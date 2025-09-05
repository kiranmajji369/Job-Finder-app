// server/routes/parseResume.js
const express = require("express");
const multer = require("multer");
const pdf = require("pdf-parse");
const mammoth = require("mammoth");
const { Client, documents } = require("mindee");
 
const router = express.Router();
 
// 10 MB limit; tweak if you want
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }
});
 
// Helper: fallback text extraction
async function fallbackExtractText(file) {
  const isPdf = file.mimetype === "application/pdf" || file.originalname.toLowerCase().endsWith(".pdf");
  const isDocx = file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              || file.originalname.toLowerCase().endsWith(".docx");
  if (isPdf) {
    const data = await pdf(file.buffer);
    return data.text || "";
  }
  if (isDocx) {
    const { value } = await mammoth.extractRawText({ buffer: file.buffer });
    return value || "";
  }
  // Last resort plain text
  return file.buffer.toString("utf8");
}
 
router.post("/parse-resume", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
 
    const mindee = new Client({ apiKey: process.env.MINDEE_API_KEY });
    const input = mindee.docFromBuffer(req.file.buffer, req.file.originalname);
 
    let skills = [];
    let text = "";
 
    try {
      // Mindee first (ResumeV1)
      const apiResponse = await mindee.parse(documents.ResumeV1, input);
 
      // Skills (Mindee Resume v1)
      const rawSkills =
        apiResponse?.document?.inference?.prediction?.skills || [];
 
      skills = Array.from(
        new Set(
          rawSkills
            .map(s => (typeof s === "string" ? s : s?.name))
            .filter(Boolean)
            .map(s => s.trim().toLowerCase())
        )
      );
 
      // Try to pull raw text from Mindee pages if exposed
      // (field names can vary by version; this is defensive)
      const pages = apiResponse?.document?.pages || [];
      if (pages.length) {
        text = pages
          .map(p => p?.fullText || p?.rawText || "")
          .filter(Boolean)
          .join("\n")
          .trim();
      }
    } catch (mindeeErr) {
      // Continue to fallback if Mindee fails or returns nothing useful
      console.warn("Mindee parse warning:", mindeeErr?.message || mindeeErr);
    }
 
    // Fallback / supplement raw text if Mindee didn’t give us enough
    if (!text || text.length < 200) {
      const fb = await fallbackExtractText(req.file);
      if (fb && fb.length > (text?.length || 0)) text = fb;
    }
 
    // As a tiny safety net, derive skills from text if Mindee had none
    if ((!skills || skills.length === 0) && text) {
      // very lightweight keyword sniff; replace with your curated list if needed
      const common = ["python","sql","excel","power bi","tableau","aws","terraform","docker","kubernetes","react","node","java","spark","airflow","redshift","glue"];
      const lt = text.toLowerCase();
      skills = common.filter(k => lt.includes(k));
    }
 
    return res.json({
      text: text || "",
      skills
    });
  } catch (error) {
    console.error("❌ Parse resume failed:", error);
    return res.status(500).json({ error: "Failed to parse resume" });
  }
});
 
module.exports = router;
 