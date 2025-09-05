import React from "react";
import "./RewardsPage.css";

const RewardsPage = () => {
  return (
    <div className="rewards-page">
      {/* Header */}
      <header className="rewards-header">
        <h1>🎯 JobFinder Rewards</h1>
        <p>Discover the benefits of using JobFinder</p>
      </header>

      {/* About Section */}
      <section className="about-section">
        <div className="about-left">
          <img
            src="https://t4.ftcdn.net/jpg/12/31/23/95/240_F_1231239554_pomZed1WILCgTg61UfOirlwvYHZv4HPi.jpg"
            alt="JobFinder About"
            className="about-image"
          />
        </div>
        <div className="about-right">
          <h2>About JobFinder</h2>
          <p>
            JobFinder is your trusted career partner, helping you connect with
            top companies and land your dream job. Our rewards program
            acknowledges your journey by offering special perks, priority
            applications, and career growth opportunities.
          </p>
          <p>
            Whether you are a fresher or experienced, our platform ensures that
            your job search is smooth, efficient, and rewarding.
          </p>
        </div>
      </section>

      {/* Rewards Cards */}
      <section className="cards-section">
        <div className="reward-card">
          <h3>🏆 Priority Listings</h3>
          <p>Get your profile highlighted for top recruiters.</p>
        </div>
        <div className="reward-card">
          <h3>🎁 Exclusive Perks</h3>
          <p>Access premium resources and skill-building tools.</p>
        </div>
        <div className="reward-card">
          <h3>📈 Career Growth</h3>
          <p>Get personalized career guidance and mentorship.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="rewards-footer">
        <p>© {new Date().getFullYear()} JobFinder. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default RewardsPage;
