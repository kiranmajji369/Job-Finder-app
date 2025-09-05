import React from "react";
import "./Helpage.css";

const HelpPage = () => {
  return (
    <div className="help-container">
      {/* Header */}
      <header className="help-header">
        <h1 className="help-header-heading">JobFinder Help Center</h1>
        <p className="help-header-paragraph">Your questions answered, step-by-step</p>
      </header>

      {/* Help Content */}
      <main className="help-content">
        <section className="help-section fade-in">
          <h2>🔍 How to Search for Jobs?</h2>
          <p>
            Use our search bar to enter job titles, keywords, or company names.
            You can also filter jobs by location, category, or experience level.
          </p>
        </section>

        <section className="help-section fade-in">
          <h2>📝 How to Apply?</h2>
          <p>
            Click on the job listing, review the details, and then click "Apply
            Now". You can upload your resume and cover letter directly from your
            profile.
          </p>
        </section>

        <section className="help-section fade-in">
          <h2>👤 Managing Your Profile</h2>
          <p>
            Go to the profile section to update your personal details, add
            skills, and manage your resume.
          </p>
        </section>

        <section className="help-section fade-in">
          <h2>📩 Contact Support</h2>
          <p>
            Still need help? Reach out to our support team at{" "}
            <a href="mailto:support@jobfinder.com">support@jobfinder.com</a>.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="help-footer">
        <p>© {new Date().getFullYear()} JobFinder. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HelpPage;
