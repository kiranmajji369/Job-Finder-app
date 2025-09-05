import React, { useEffect, useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./OptimizedResumePage.css";
import htmlDocx from "html-docx-js/dist/html-docx";
import html2pdf from "html2pdf.js";
import TemplateView from "../CVTamplates/TemplateView";

const OptimizedResumePage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [openTemplate, setOpenTemplate] = useState(false);

  const originalOptimizedContent =
   state?.content?.trim() 
    ? state.content.replace(/<\/?mark>/g, "") 
    : "⚠️ No optimized resume available.";

  // Keywords from compare page
  const matchedKeywords = useMemo(() => state?.matchedKeywords || [], [state]);
  const unmatchedKeywords = useMemo(() => state?.unmatchedKeywords || [], [state]);
  const extraKeywords = useMemo(() => state?.extraKeywords || [], [state]);
  const requiredSkills = useMemo(() => state?.requiredSkills || [], [state]);

  // States
  const [resumeContent, setResumeContent] = useState(originalOptimizedContent);
  const [editedContent, setEditedContent] = useState(originalOptimizedContent);
  const [currentMatch, setCurrentMatch] = useState(
    state?.updatedMatchPercentage || state?.matchPercentage || 0
  );
  const [isEditing, setIsEditing] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);

  // Template carousel index
  const [templateIndex, setTemplateIndex] = useState(0);

  /** ------------ ATS Score ------------ */
  const calculateATSScore = (resumeText, requiredSkills) => {
    if (!resumeText || !requiredSkills || requiredSkills.length === 0) return 0;

    let matched = 0;
    requiredSkills.forEach((skill) => {
      const regex = new RegExp(`\\b${skill}\\b`, "i");
      if (regex.test(resumeText)) {
        matched++;
      }
    });

    return Math.round((matched / requiredSkills.length) * 100);
  };

  useEffect(() => {
    if (requiredSkills.length > 0) {
      const score = calculateATSScore(editedContent, requiredSkills);
      setCurrentMatch(score);
    }
  }, [editedContent, requiredSkills]);

  /** ------------ Template List ------------ */
  const templates = [
    { id: "junior", img: "/templates/cv1.png", wrapper: (c) => `<h1>Junior Resume</h1><hr/>${c}` },
    { id: "senior", img: "/templates/cv2.png", wrapper: (c) => `<h1>Senior Resume</h1><hr/>${c}` },
    { id: "executive", img: "/templates/cv5.png", wrapper: (c) => `<h1>Executive Resume</h1><hr/>${c}` },
    { id: "intern", img: "/templates/cv3.png", wrapper: (c) => `<h1>Intern Resume</h1><hr/>${c}` },
    { id: "creative", img: "/templates/cv6.png", wrapper: (c) => `<h1>Creative Resume</h1><hr/>${c}` },
    { id: "minimal", img: "/templates/cv4.png", wrapper: (c) => `<h1>Minimal Resume</h1><hr/>${c}` },
  ];

  const getFinalContent = () => {
    const content = isEditing ? editedContent : resumeContent;
    const template = templates.find((t) => t.id === selectedTemplate);
    return template ? template.wrapper(content.replace(/\n/g, "<br>")) : content;
  };


  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!hovering) return;
    const interval = setInterval(() => {
      if (templateIndex + 3 < templates.length) {
        handleNext();
      } else {
        // if at end, flip direction and go backwards
        handlePrev();
      }
    }, 1200); // scroll every 1.2 sec
    return () => clearInterval(interval);
  }, [hovering, templateIndex]);


  /** ------------ Downloads ------------ */
  const handleDownloadTxt = () => {
    const blob = new Blob([editedContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Optimized_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  const handleDownloadWord = () => {
    const htmlContent = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>${getFinalContent()}</body></html>`;
    const converted = htmlDocx.asBlob(htmlContent);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(converted);
    link.download = "Optimized_Resume.docx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const handleDownloadPDF = () => {
    const element = document.createElement("div");
    element.innerHTML = getFinalContent();
    html2pdf().set({ filename: "Optimized_Resume.pdf" }).from(element).save();
  };

  /** ------------ Keyword Actions ------------ */
  const handleUndoKeywords = () => {
    setResumeContent(originalOptimizedContent);
    setEditedContent(originalOptimizedContent);
    setIsHighlighted(false);
  };
  const handleHighlight = () => {
    let highlighted = editedContent;
    matchedKeywords.forEach((kw) => {
      const regex = new RegExp(`\\b(${kw})\\b`, "gi");
      highlighted = highlighted.replace(regex);
    });
    setResumeContent(highlighted);
    setIsHighlighted(true);
  };

  const handleBack = () => {
    navigate("/compare-result", { state: state?.previousState || {} });
  };

  /** ------------ Carousel Controls ------------ */
  const handleNext = () => {
    if (templateIndex + 3 < templates.length) {
      setTemplateIndex(templateIndex + 3);
    }
  };
  const handlePrev = () => {
    if (templateIndex - 3 >= 0) {
      setTemplateIndex(templateIndex - 3);
    }
  };

  return (
    <div className="optimized-page-container">
      <button className="back-button" onClick={handleBack}>← Back</button>

      <div className="optimized-box">
        <div className="optimized-header">
          <h1 className="title">✨ Optimized Resume</h1>
          <span className="score-badge">📊 ATS Score: {currentMatch}%</span>
        </div>

        <div className="resume-box">
          {isEditing ? (
            <textarea
              className="resume-editor"
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              rows={20}
            />
          ) : isHighlighted ? (
            <div
              className="resume-html-output"
              dangerouslySetInnerHTML={{ __html: resumeContent }}
            />
          ) : (
            <pre className="resume-html-output">{editedContent}</pre>
          )}
        </div>

        {/* Action Buttons */}
        <div className="button-group">
          <button className="action-btn" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? "💾 Save" : "✏️ Edit"}
          </button>
          <button className="action-btn" onClick={handleDownloadTxt}>Download .txt</button>
          <button className="action-btn" onClick={handleDownloadWord}>Download .docx</button>
          <button className="action-btn" onClick={handleDownloadPDF}>Download .pdf</button>
          <button className="action-btn" onClick={handleHighlight}>Highlight Keywords</button>
          <button className="action-btn" onClick={handleUndoKeywords}>↩ Undo Highlights</button>
        </div>
      </div>

      {/* Template Section */}
      <div className="template-section">
        <h2 className="template-heading">
          Choose a <span className="highlight">Resume Template</span>
        </h2>

        <div className="carousel-container">
          <div
            className="arrow-wrapper"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            
          </div>

          <div className="optimse-template-grid">
  {templates.slice(templateIndex, templateIndex + 3).map((t, i) => {
    const globalIndex = templateIndex + i; // real index (0–5)
    return (
      <div
        key={t.id}
        className={`optimse-template-card ${selectedTemplate === t.id ? "optimse-selected-template" : ""}`}
      >
        <img src={t.img} alt={t.id} className="optimse-template-image" />
        <button
          className="optimse-template-download-button"
          onClick={() => setOpenTemplate("template" + globalIndex)} // ✅ use global index
        >
          View Resume
        </button>
      </div>
    );
  })}
</div>

          <button
              className="arrow-btn"
              onClick={templateIndex + 3 < templates.length ? handleNext : handlePrev}
            >
              {templateIndex + 3 < templates.length ? "➡" : "⬅"}
            </button>
        </div>
      </div>

      <TemplateView openTemplate={openTemplate} setOpenTemplate={setOpenTemplate} cvData={state.cvData} />

      <footer className="footer">
      <div className="footer-container">
        {/* Logo & About */}
        <div className="footer-section footer-logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TV_2015.png"
            alt="Company Logo"
            className="logo-img"
          />
          <p>Smart Job Application – Your Gateway to Career Success.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">Templates</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" /></a>
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" /></a>
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733561.png" alt="LinkedIn" /></a>
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Instagram" /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Smart Job Application. All rights reserved.</p>
      </div>
    </footer>
    </div>
  );
};
export default OptimizedResumePage;
