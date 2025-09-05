import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./CompareResultPage.css";

const CompareResultPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const results = state?.results || [];
  const resumeResults = results;
  const jobDescription = state?.jobDescription || "";

  const [showModal, setShowModal] = useState(false);
  const [optimizedMap, setOptimizedMap] = useState({});
  const [removedMap, setRemovedMap] = useState({});
  const [extraRemovedMap, setExtraRemovedMap] = useState({});
  const [pendingKeywords, setPendingKeywords] = useState([]);
  const [pendingIndex, setPendingIndex] = useState(null);
  const [loadingIdx, setLoadingIdx] = useState(null);
  const [originalText, setOriginalText] = useState("");
  const [unmatchedKeywords, setUnmatchedKeywords] = useState([]);
  const [extraKeywords, setExtraKeywords] = useState([]);
  const [filename, setFilename] = useState("");
  const [cvDetails, setCvDetails] = useState({});
  const cleanContent = (text) => text.replace(/<\/?mark>/g, "");

  const handleAddBackKeyword = (index, keyword) => {
    console.log("Add back keyword:", index, keyword);
  };

  const initialJobDetails = {
    company: results[0]?.filename || "N/A",
    companyName: results[0]?.companyName || "N/A",
    position: state?.position || "N/A",
    jobTitle: state?.jobTitle || "N/A",
    jobTitleResume: results[0]?.jobTitleResume || "N/A",
    jobTitleJobDescription: results[0]?.jobTitleJobDescription || "N/A",
    candidateName: results[0]?.candidateName || "N/A",
    resumeTitle: results[0]?.resumeTitle || "N/A",
    yearsOfExperienceJob: results[0]?.yearsOfExperience?.resume || "N/A",
    yearsOfExperienceResume:
      results[0]?.yearsOfExperience?.jobDescription || "N/A",
    educationJob: results[0]?.education?.jobDescription || "N/A",
    educationResume: results[0]?.education?.resume || "N/A",
    industryExperienceResume: results[0]?.industryExperience?.resume || "N/A",
    industryExperienceJob: results[0]?.industryExperience?.jobDescription || "N/A",
    jobKeywords: (results[0]?.jobKeywords || [])
      .map((k) => ({ text: k, match: true }))
      .concat(
        (results[0]?.unmatchedKeywords || []).map((k) => ({
          text: k,
          match: false,
        }))
      ),
    unmatchedKeywords: results[0]?.unmatchedKeywords || [],
    matchedKeywords: results[0]?.matchedKeywords || [],
    summary: results[0]?.summary || "",
    score: results[0]?.matchPercentage || 0,
  };

  const [jobDetails, setJobDetails] = useState(initialJobDetails);

  const handleDragStart = (e, keyword) => {
    e.dataTransfer.setData("keyword", keyword);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const keyword = e.dataTransfer.getData("keyword");

    if (
      keyword &&
      jobDetails.unmatchedKeywords.includes(keyword) &&
      !jobDetails.matchedKeywords.includes(keyword)
    ) {
      setJobDetails((prev) => ({
        ...prev,
        unmatchedKeywords: prev.unmatchedKeywords.filter(
          (item) => item !== keyword
        ),
        matchedKeywords: [...prev.matchedKeywords, keyword],
      }));
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (!resumeResults.length) {
      navigate("/");
    }
  }, [resumeResults, navigate]);

  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showModal]);

  const downloadTxt = (idx, filename) => {
    const content = optimizedMap[idx] || "";
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Optimized_${filename.replace(/\.[^/.]+$/, "")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const previewBeforeOptimize = (
    resumeText,
    unmatchedKeywords,
    extraKeywords,
    idx
  ) => {
    const unremovedUnmatched = unmatchedKeywords.filter(
      (k) => !(removedMap[idx] || []).includes(k)
    );
    const unremovedExtras = extraKeywords.filter(
      (k) => !(extraRemovedMap[idx] || []).includes(k)
    );
    setPendingKeywords([...unremovedUnmatched, ...unremovedExtras]);
    setPendingIndex(idx);
    setShowModal(true);
  };

  return (
    <div className="compare-main-container">
      <div className="compare-container">
        <div className="sub-compare-container">
          <header className="compare-header">
            <h2 className="compare-header-main">Your Resume is a Partial Match — Let’s Make It Great</h2>
            <p>You're on the right track, but some keywords are still missing.</p>
          </header>
          <div className="page-content">
            <div className="compare-overview">
              <div className="overview">
                <h3>Overview</h3>
              </div>
              <div className="company">
                <div className="sub-logo">
                  <strong>{jobDetails.company}</strong>
                  <div className="sub-logo-heading">{jobDetails.candidateName}</div>
                </div>
              </div>
              <div className="resume">
                <div className="resume-icon">📄</div>
                <div>
                  <strong>{jobDetails.companyName}</strong>
                  <div>{jobDetails.filename}</div>
                </div>
              </div>
            </div>

            <div className="row-one">
              <div className="label job-title">Job Title </div>
              <div className="label-content resume-title">{jobDetails.jobTitleResume}</div>
              <div className="label-content jd-title">{jobDetails.jobTitleJobDescription}</div>
            </div>

            <div className="row-two">
              <div className="label experience">Years of Experience </div>
              <div className="label-content resume-exp ">{jobDetails.yearsOfExperienceJob}</div>
              <div className="label-content job-exp">{jobDetails.yearsOfExperienceResume}</div>
            </div>

            <div className="row-three">
              <div className="label education">Education </div>
              <div className="label-content resume-edu">{jobDetails.educationResume}</div>
              <div className="label-content jd-edu">{jobDetails.educationJob}</div>
            </div>

            <div className="row-four">
              <div className="label industry">Industry Experience</div>
              <div className="label-content resume-ind">{jobDetails.industryExperienceResume}</div>
              <div className="label-content jd-ind">{jobDetails.industryExperienceJob}</div>
            </div>

            <div className="row-five">
              <div className="label keywords">
                Job Keywords ({jobDetails.jobKeywords.filter((k) => k.match).length}/
                {jobDetails.jobKeywords.length})
              </div>
              <div className="tags-two">
                {jobDetails.jobKeywords.map((kw, i) => (
                  <span key={i} className={`tag ${kw.match ? "match" : "missing"}`}>
                    {kw.text}
                  </span>
                ))}
              </div>
            </div>


            <div className="box unmatched">
              <h3>Unmatched Keywords</h3>
              {jobDetails.unmatchedKeywords.length === 0 && (
                <p className="empty">No unmatched keywords left</p>
              )}
              {jobDetails.unmatchedKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="keyword"
                  draggable
                  onDragStart={(e) => handleDragStart(e, keyword)}
                >
                  {keyword}
                </div>
              ))}
            </div>

            <div
              className="box matched matched-keywords"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <h3>Keywords to Use</h3>
              {jobDetails.matchedKeywords.length === 0 && (
                <p className="empty">Drag keywords here</p>
              )}
              {jobDetails.matchedKeywords.map((keyword, index) => (
                <div key={index} className="keyword matched-item">
                  {keyword}
                </div>
              ))}
            </div>

            <div className="row-six">
              <div className="label warning">Summary </div>
              <div className="label-content-last">{jobDetails.summary}</div>
            </div>
          </div>
        </div>

        <div className="actions">
          <button
            className="btn preview-btn"
            onClick={() =>
              previewBeforeOptimize(originalText, unmatchedKeywords, extraKeywords, 0)
            }
            disabled={loadingIdx === 0}
          >
            {loadingIdx === 0 ? "Generating…" : "👁️ Preview Optimized Resume"}
          </button>
          <button
            className="btn download-btn"
            onClick={() => downloadTxt(0, filename)}
            disabled={!optimizedMap[0]}
          >
            ⬇️ Download Optimized Resume
          </button>
        </div>

        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2 className="modal-title">📝 Confirm Keywords to Add</h2>
              <p className="modal-desc">
                The following keywords will be added to the optimized resume:
              </p>
              <div
                className="pills"
                style={{ marginTop: "1rem" }}
                onDrop={(e) => handleDrop(e, "pending")}
                onDragOver={handleDragOver}
              >
                {jobDetails.matchedKeywords.length ? (
                  jobDetails.matchedKeywords.map((kw, idx) => (
                    <span
                      key={idx}
                      className="pill preview"
                      draggable
                      onDragStart={(e) => handleDragStart(e, kw, "pending")}
                    >
                      {kw}
                    </span>
                  ))
                ) : (
                  <span className="none-text">No keywords</span>
                )}
              </div>
              <div className="actions" style={{ marginTop: "1.5rem" }}>
                <button className="btn close-btn" onClick={() => setShowModal(false)}>
                  ← Go Back
                </button>
                <button
                  className="btn preview-btn"
                  onClick={async () => {
                    const resumeText = resumeResults[pendingIndex]?.originalText;
                    const unmatchedKeywords =
                      resumeResults[pendingIndex]?.unmatchedKeywords.filter(
                        (k) => !(removedMap[pendingIndex] || []).includes(k)
                      ) || [];
                    const extraKeywords =
                      resumeResults[pendingIndex]?.extraKeywords.filter(
                        (k) => !(extraRemovedMap[pendingIndex] || []).includes(k)
                      ) || [];

                    setShowModal(false);
                    setLoadingIdx(pendingIndex);

                    try {
                      const { data } = await axios.post(
                        "https://jobfinder-api.bedatatech.com/api/generate-optimized-resume",
                        {
                          resumeText,
                          unmatchedKeywords,
                          extraKeywords,
                          jobDescription,
                        }
                      );

                      navigate("/optimized-resume", {
                        state: {
                          resumeText,
                          jobDescription,
                          unmatchedKeywords,
                          matchPercentage:
                            data.updatedMatchPercentage ||
                            resumeResults[pendingIndex]?.matchPercentage ||
                            0,
                          content: data.optimizedResume,
                          highlightedContent: data.highlightedResume,
                          insertedKeywords: data.insertedKeywords,
                          removedKeywords: data.removedKeywords || [],
                          cvData: data.cvData,
                          previousState: state,
                        },
                      });
                    } catch (err) {
                      console.error("Failed to optimize resume:", err.message);
                      alert("Something went wrong while generating the optimized resume.");
                    } finally {
                      setLoadingIdx(null);
                    }
                  }}
                >
                  ✅ Confirm
                </button>
              </div>
            </div>
          </div>
        )}

        <button className="improve-button">Improve My Resume for This Job</button>
      </div>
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

export default CompareResultPage;
