import React from "react";
import { useLocation } from "react-router-dom";
import "./extrapage.css";

const ComparePage = () => {
  const { state } = useLocation();

  // Here, state should contain all the fields returned from your backend JSON
  const jobDetails = {
    company: state.company || "N/A",
    position: state.position || "N/A",
    jobTitle: state.jobTitle || "N/A",
    resumeTitle: state.resumeTitle || "N/A",
    yearsOfExperienceJob: state.yearsOfExperience?.jobDescription || "N/A",
    yearsOfExperienceResume: state.yearsOfExperience?.resume || "N/A",
    educationJob: state.education?.jobDescription || "N/A",
    educationResume: state.education?.resume || "N/A",
    industryExperience: state.industryExperience || [],
    jobKeywords: (state.matchedKeywords || []).map(k => ({ text: k, match: true }))
      .concat((state.unmatchedKeywords || []).map(k => ({ text: k, match: false }))),
    summary: state.summary || "",
    score: state.matchPercentage || 0
  };

  return (
    <div className="compare-container">
      <header className="compare-header">
        <h2>Your Resume is a Partial Match — Let’s Make It Great</h2>
        <p>You're on the right track, but some keywords are still missing.</p>
      </header>

      <div className="compare-overview">
        <div className="overview">
          <h3>Overview</h3>
        </div>
        <div className="company">
          <div className="logo">{jobDetails.company.charAt(0)}</div>
          <div className="sub-logo">
            <strong>{jobDetails.company}</strong>
            <div>{jobDetails.position}</div>
          </div>
        </div>
        <div className="resume">
          <div className="resume-icon">📄</div>
          <div>
            <strong>Your resume</strong>
            <div>{jobDetails.resumeTitle}</div>
          </div>
        </div>
      </div>

      <div className="row-one">
        <div className="label">Job Title ✅</div>
        <div className="label-content-one">{jobDetails.jobTitle}</div>
        <div className="label-content-two">{jobDetails.resumeTitle}</div>
      </div>

      <div className="row-two">
        <div className="label-one">Years of Experience ✅</div>
        <div className="label-content-three">{jobDetails.yearsOfExperienceJob}</div>
        <div className="label-content-four">{jobDetails.yearsOfExperienceResume}</div>
      </div>

      <div className="row-three">
        <div className="label-two">Education ✅</div>
        <div className="label-content-five">{jobDetails.educationJob}</div>
        <div className="label-content-six">{jobDetails.educationResume}</div>
      </div>

      <div className="row-four">
        <div className="label warning">Industry Experience ⚠️</div>
        <div className="tags">
          {jobDetails.industryExperience.map((tag, i) => (
            <span key={i} className="tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="row-five">
        <div className="label warning">
          Job Keywords ({jobDetails.jobKeywords.filter(k => k.match).length}/{jobDetails.jobKeywords.length}) ⚠️
        </div>
        <div className="tags-two">
          {jobDetails.jobKeywords.map((kw, i) => (
            <span key={i} className={`tag ${kw.match ? "match" : ""}`}>
              {kw.match ? "👍" : ""} {kw.text}
            </span>
          ))}
        </div>
      </div>

      <div className="row-six">
        <div className="label warning">Summary ⚠️</div>
        <div className="label-content-last">{jobDetails.summary}</div>
      </div>

      <div className="compare-score">
        <div className="score-circle">{jobDetails.score}</div>
        <span>{jobDetails.score >= 8 ? "Excellent" : jobDetails.score >= 6 ? "Fair" : "Poor"}</span>
      </div>

      <button className="improve-btn">Improve My Resume for This Job</button>
    </div>
  );
};

export default ComparePage;
