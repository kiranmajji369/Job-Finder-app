// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const morgan = require("morgan");
const nodemailer = require("nodemailer");
const { MongoClient } = require("mongodb");
const { OpenAI } = require("openai");
const pdfParse = require("pdf-parse");
// const parseResume = require('./routes/parseResume');

const app = express();
const isDev = process.env.NODE_ENV !== "production";

app.use(helmet());
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

// Limit requests
const limiter = rateLimit({ windowMs: 60 * 1000, max: 60 });
app.use(limiter);

// === ENV CHECK ===
["OPENAI_API_KEY", "MONGO_URI", "EMAIL_USER", "EMAIL_PASSWORD"].forEach((k) => {
  if (!process.env[k]) console.warn(`⚠️  Missing env var: ${k}`);
});

// === MONGO DB CONNECTION ===
let mongoClient;
async function connectDB() {
  if (!process.env.MONGO_URI) return;
  try {
    mongoClient = new MongoClient(process.env.MONGO_URI, { tls: true });
    await mongoClient.connect();
    console.log("✅ Connected to MongoDB Atlas");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    if (!isDev) process.exit(1);
  }
}
connectDB();
function getDb(dbName = "InterviewBot") {
  return mongoClient ? mongoClient.db(dbName) : null;
}

// === OPENAI CONFIG ===
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// === MULTER CONFIG ===
const upload = multer({ storage: multer.memoryStorage() });

// === UTILITY: SAFE JSON PARSE FROM TEXT ===
function safeParseJSONFromText(text) {
  if (!text) return null;
  const s = text.indexOf("{");
  const e = text.lastIndexOf("}");
  if (s === -1 || e === -1 || e <= s) return null;
  try {
    return JSON.parse(text.slice(s, e + 1));
  } catch {
    return null;
  }
}

// === HEALTH CHECK ===
app.get("/api/health", (_, res) => {
  res.json({
    ok: true,
    env: isDev ? "development" : "production",
    hasMongo: !!mongoClient,
    hasOpenAI: !!process.env.OPENAI_API_KEY,
  });
});

// === PARSE RESUME TEXT FROM PDF ===
app.post(
  "/api/parse-resume-text",
  upload.single("resume"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No resume file uploaded" });
      }

      const pdfBuffer = req.file.buffer;
      const pdfData = await pdfParse(pdfBuffer);
      const resumeText = pdfData.text;

      res.json({ resumeText });
    } catch (err) {
      console.error("❌ Resume parsing failed:", err.message);
      res.status(500).json({ error: "Resume parsing failed" });
    }
  }
);

// === COMPARE RESUME WITH JOB DESCRIPTION ===
app.post("/api/compare-resume", upload.single("resume"), async (req, res) => {
  try {
    const jobDescription = req.body.jobDescription;
    if (!req.file || !jobDescription) {
      return res
        .status(400)
        .json({ error: "Missing resume file or job description" });
    }

    const pdfBuffer = req.file.buffer;
    const pdfData = await pdfParse(pdfBuffer);
    const resumeText = pdfData.text;
    const prompt = `Compare the following resume and job description. Identify matched and unmatched keywords.

Return strict JSON:
{
  "matchPercentage": number,
  "matchedKeywords": string[],
  "unmatchedKeywords": string[],
  "yearsOfExperience": {
    "resume": string,
    "jobDescription": string
  },
  "education": {
    "resume": string,
    "jobDescription": string
  },
  "industryExperience": {
    "resume": string,
    "jobDescription": string
  },
  "jobKeywords": string[], // 5 out of 11 based on job description
  "summary": string, // what is needed for the resume to meet the job description
  "jobTitle": string, // main job title for comparison
  "jobTitleResume": string, // extracted from resume
  "jobTitleJobDescription": string, // extracted from job description
  "candidateName": string, // extracted from resume
  "companyName": string // extracted from job description
}

If any field is missing in the source text, return "Not specified".
Ensure "companyName" is derived from the Job Description content.

Resume:
${resumeText}
Job Description:
${jobDescription}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 1000,
    });

    console.log(completion.choices[0].message.content);

    const result = safeParseJSONFromText(completion.choices[0].message.content);
    console.log(result);

    if (!result) throw new Error("Failed to parse OpenAI result");

    res.json({
      results: [
        {
          filename: req.file.originalname,
          originalText: resumeText,
          jobDescription,
          ...result,
          extraKeywords: [],
        },
      ],
    });
  } catch (err) {
    console.error("❌ Resume comparison failed:", err.message);
    res.status(500).json({ error: "Resume comparison failed" });
  }
});

// === OPTIMIZE RESUME BY ADDING KEYWORDS ===
app.post("/api/generate-optimized-resume", async (req, res) => {
  try {
    const {
      resumeText,
      unmatchedKeywords = [],
      extraKeywords = [],
      jobDescription,
    } = req.body;

    if (!resumeText || !jobDescription) {
      return res
        .status(400)
        .json({ error: "Missing resumeText or jobDescription" });
    }

    const keywords = [...unmatchedKeywords, ...extraKeywords];
    const prompt = `Improve this resume by naturally incorporating the following keywords into the experience sections only, using action-result format: ${keywords.join(
      ", "
    )}. 
Do NOT use <mark> or any HTML tags. Return plain text only.

Resume:
${resumeText}`;


    // Generate optimized resume
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 1200,
    });

    const optimized = completion.choices[0].message.content.trim();
    const newScore = 65 + keywords.length * 2;

    // 🔹 Analyze structured CV details
    const analyzePrompt = `Extract structured CV data from the following resume text.
Return ONLY valid JSON, without explanations, without markdown, no extra text.
Format:
{
  "personal": {
    "fullName": "",
    "phone": "",
    "address": "",
    "summary": "",
    "linkedin": "",
    "github": "",
    "portfolio": "",
    "declaration": ""
  },
  "education": [
    {
      "institution": "",
      "degree": "",
      "field": "",
      "percentage": "",
      "startDate": "",
      "endDate": ""
    }
  ],
  "skills": [
    {
      "skill_name": "",
      "level": ""
    }
  ],
  "experience": [
    {
      "company_name": "",
      "job_title": "",
      "start_date": "",
      "end_date": "",
      "description": ""
    }
  ],
  "projects": [
    {
      "project_title": "",
      "description": "",
      "link": ""
    }
  ]
}

Resume Text:
${optimized}`;

    const analysisCompletion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: analyzePrompt }],
      temperature: 0,
      max_tokens: 1500,
    });

    let cvData = {};
    try {
      let raw = analysisCompletion.choices[0].message.content.trim();
      // Remove ```json or ``` wrappers if present
      raw = raw.replace(/```json|```/g, "").trim();
      cvData = JSON.parse(raw);
    } catch (e) {
      console.error("❌ Failed to parse cvData JSON:", e.message);
      cvData = {};
    }

    // Final response
    res.json({
      optimizedResume: optimized,
      highlightedResume: optimized,
      insertedKeywords: keywords,
      updatedMatchPercentage: Math.min(newScore, 100),
      cvData, // structured data
    });
  } catch (err) {
    console.error("❌ Resume optimization failed:", err.message);
    res.status(500).json({ error: "Resume optimization failed" });
  }
});

// === CUSTOM PARSE ROUTE ===
// const parseResumeRoute = require('./route/parseResume');
// app.use('/api', parseResumeRoute);

// === START SERVER ===
const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
