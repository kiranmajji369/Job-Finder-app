// LandingPage.js
import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaBriefcase, FaRocket, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { FaSearch, FaBell, FaFileAlt, FaUserTie } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { Helmet } from 'react-helmet-async';
import ladyImage from '../assets/lady-smiling.png';
import mobileMock from '../assets/mobile-score.png';
import tabletMock from '../assets/tablet-score.png';
import template1 from '../assets/template1.png';
import template2 from '../assets/template2.png';
import template3 from '../assets/template3.png';
import template4 from '../assets/template4.png';
import FadeInOnScroll from '../components/FadeInOnScroll';
import './LandingPage.css';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';


const scrollSmooth = {
  scrollBehavior: 'smooth',
};

const fadeInVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const slides = [
  {
    img: "https://media.istockphoto.com/id/2164980700/photo/hands-pen-and-human-resources-with-cv-laptop-with-hiring-news-on-company-website-and.jpg?s=612x612&w=0&k=20&c=FSrUY5a57-hhR_aE7m7u6VHSihX7lVKVOkpLAAGkAHY=",
    title: "Optimized Resumes for Better Jobs",
    text: "Our AI-powered resume builder doesn’t just format your resume — it analyzes job descriptions, matches the right keywords, and highlights your most relevant skills. Stand out from the crowd with a polished, professional, and fully tailored resume that hiring managers can’t ignore."
  },
  {
    img: "https://media.istockphoto.com/id/587892248/photo/young-woman-holding-her-resume.jpg?s=612x612&w=0&k=20&c=Qy6zz5CXFUL85zyESAMfZBNUP9oScyb8KNxt1NL2Y9g=",
    title: "Instant ATS Scoring",
    text: "No more guesswork — get real-time ATS (Applicant Tracking System) scores for every job you apply to. Our tool instantly shows you where your resume stands, identifies missing keywords, and gives actionable tips to boost your chances of making it to the interview stage."
  },
  {
    img: "https://media.istockphoto.com/id/1462693557/photo/the-concept-of-employment-and-job-interviews-young-woman-during-job-interview-main-focus-on-cv.jpg?s=612x612&w=0&k=20&c=YBe65B9A-tfuf8kRrRMNR7aAG63DQBRlx4MbNpUtwCA=",
    title: "Proven Results",
    text: "Join thousands of successful job seekers who have used our AI tools to land interviews and secure offers faster. Whether you’re a fresh graduate or an experienced professional, our platform is built to give you a competitive edge in today’s tough job market."
  },
  {
    img: "https://media.istockphoto.com/id/1307598870/photo/male-indian-hr-recruiter-or-employer-holding-cv-having-online-virtual-job-interview-meeting.jpg?b=1&s=612x612&w=0&k=20&c=0jPXbCBBxybOVl3lV8n8-iLJi-x9zpapfsapXL-PA2w=",
    title: "Personalized Career Insights",
    text: "Beyond resumes, we provide data-driven career advice, trending industry skills, and tailored growth plans to help you make smarter career decisions. Stay ahead of the competition with insights that matter."
  }
];

const templates = [
  {
    id: 1,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMRWG_5Us5IflVK4V0l8R8HI2hTCX40wailg&s",
    title: "Portfolio Template",
    desc: "A modern portfolio design to showcase your work.",
  },
  {
    id: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPaQR9HeaLBKxMCb1KqQ8kgKZLxoWOn0rgJA&s",
    title: "E-commerce Template",
    desc: "A clean and stylish store layout for your products.",
  },
  {
    id: 3,
    img: "https://media.istockphoto.com/id/1982340167/vector/resume-template-professional-cv-template-resume-and-cover-letter-layout-design-vector.jpg?s=612x612&w=0&k=20&c=fPJo5jC6tGm3BNMsvMv22fMPmHt_fiHAIEYifQ_uLrg=",
    title: "Blog Template",
    desc: "A minimal blog layout to share your stories.",
  },
  {
    id: 4,
    img: "https://media.istockphoto.com/id/1194631932/vector/modern-yellow-cv-resume-design.jpg?s=612x612&w=0&k=20&c=E0JLOtexqtSeHT1VUKsKLaQUrWbJOEdMtMxw-aWdW6A=",
    title: "Business Template",
    desc: "A professional design for companies and agencies.",
  },
];

const features = [
  {
    icon: <FaSearch className="feature-icon" />,
    title: "Smart Job Search",
    desc: "Find jobs tailored to your skills, location, and preferences with AI-powered suggestions.",
  },
  {
    icon: <FaBell className="feature-icon" />,
    title: "Instant Alerts",
    desc: "Get real-time notifications when new job openings match your profile.",
  },
  {
    icon: <FaFileAlt className="feature-icon" />,
    title: "Resume Builder",
    desc: "Create and update your professional resume quickly with our easy-to-use tools.",
  },
  {
    icon: <FaUserTie className="feature-icon" />,
    title: "Career Guidance",
    desc: "Receive AI-driven tips and resources to improve your chances of landing your dream job.",
  },
];

const ratingsData = [
  {
    name: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    rating: 4.8,
    totalRatings: 2345,
  },
  {
    name: "Indeed",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzHMJr8g-1H1Apw3TMBi83DrvplorTd_4qqA&s",
    rating: 4.6,
    totalRatings: "1892 members",
  },
  {
    name: "Naukri",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgmK9UhEzXdrsRKlyDEk8TPuCR_WWehXFgAQ&s ",
    rating: 4.7,
    totalRatings: 3102,
  },
  {
    name: "LinkedIn",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
    rating: 4.9,
    totalRatings: 4567,
  },
];

const LandingPage = () => {
  const navigate = useNavigate(); // ✅ Added
  const [activeSlide, setActiveSlide] = useState(0);
  return (
    <div className="homepage">

      {/* 1️⃣ Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Upload and Optimize Your Resume</h1>
          <p className="hero-subtitle">Find your best matches, get instant comparisons, and refine your resume using AI.</p>
          <button className="hero-button" onClick={() => navigate("/compare")}>
            Upload Resume
          </button>
        </div>
      </section>

      {/* 2️⃣ Info Section */}
      <section className="info-section">
        <h2 className="info-title">Your Path to Career Success</h2>
        <p className="info-subtitle">From keyword optimization to ATS-friendly formatting, we help you stand out.</p>
        <div className="cards-row">
          <div className="info-card">
            <FaCheckCircle className="card-icon" />
            <h3 className="card-title">ATS Friendly</h3>
            <p className="card-text">Ensure your resume passes Applicant Tracking Systems with ease.</p>
          </div>
          <div className="info-card">
            <FaBriefcase className="card-icon" />
            <h3 className="card-title">Targeted Matches</h3>
            <p className="card-text">Match your resume to the job description with precision.</p>
          </div>
          <div className="info-card">
            <FaRocket className="card-icon" />
            <h3 className="card-title">Faster Results</h3>
            <p className="card-text">Boost interview calls with strategic keyword integration.</p>
          </div>
        </div>
      </section>

      {/* 3️⃣ Slider Section */}
      <section className="slider-section">
        <div className="slider">
          <div className="slider-left">
            <img
              className="slider-image"
              src={slides[activeSlide].img}
              alt={slides[activeSlide].title}
            />
          </div>
          <div className="slider-right">
            <h2 className="slider-title">{slides[activeSlide].title}</h2>
            <p className="slider-text">{slides[activeSlide].text}</p>
          </div>
        </div>
        <div className="slider-controls">
          <button
            className="slider-button slider-prev"
            onClick={() => setActiveSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1))}
          >
            <FaArrowLeft />
          </button>
          <button
            className="slider-button slider-next"
            onClick={() => setActiveSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1))}
          >
            <FaArrowRight />
          </button>
        </div>
      </section>

      {/* 4️⃣ Companies Scroll Section */}
      <section className="companies-section">
        <div className="scroll-wrapper">
          <div className="scroll-track">
            {[
              { name: "Amazon", src: "/images/amazon.png" },
              { name: "Google", src: "/images/google.png" },
              { name: "Microsoft", src: "/images/microsoft.png" },
              { name: "Meta", src: "/images/meta.png" },
              { name: "Netflix", src: "/images/netflix.png" },
              { name: "Salesforce", src: "/images/salesforce.png" },
              { name: "LinkedIn", src: "/images/linkedin.png" },
              { name: "Adobe", src: "/images/adobe.png" },
              { name: "Spotify", src: "/images/spotify.png" },
              { name: "Uber", src: "/images/uber.png" },
              { name: "Tesla", src: "/images/tesla.png" },
              { name: "Airbnb", src: "/images/airbnb.png" },
              { name: "Apple", src: "/images/apple.png" },
              { name: "Stripe", src: "/images/stripe.png" },
              { name: "Oracle", src: "/images/oracle.png" },
            ]
              // duplicate for seamless scrolling
              .concat([
                { name: "Amazon", src: "/images/amazon.png" },
                { name: "Google", src: "/images/google.png" },
                { name: "Microsoft", src: "/images/microsoft.png" },
                { name: "Meta", src: "/images/meta.png" },
                { name: "Netflix", src: "/images/netflix.png" },
                { name: "Salesforce", src: "/images/salesforce.png" },
                { name: "LinkedIn", src: "/images/linkedin.png" },
                { name: "Adobe", src: "/images/adobe.png" },
                { name: "Spotify", src: "/images/spotify.png" },
                { name: "Uber", src: "/images/uber.png" },
                { name: "Tesla", src: "/images/tesla.png" },
                { name: "Airbnb", src: "/images/airbnb.png" },
                { name: "Apple", src: "/images/apple.png" },
                { name: "Stripe", src: "/images/stripe.png" },
                { name: "Oracle", src: "/images/oracle.png" },
              ])
              .map((company, index) => (
                <span className="company-pill" key={index}>
                  <img src={company.src} alt={company.name} className="company-logo" />
                </span>
              ))}
          </div>
        </div>
      </section>
      {/* 5️⃣ Content + Image Section */}
      <section className="content-image-section">
        <div className="content-left">
          <h2 className="content-left-title">Stand Out with Every Application</h2>
          <p className="content-left-text">
            Our platform gives you insights and tools to make your resume as strong as possible.
            From AI-powered keyword suggestions to real-time ATS scoring, we ensure every application you send is
            tailored, polished, and stands out from the competition.
          </p>
          <button
            className="content-left-button"
            onClick={() => navigate("/compare")}
          >
            Get Started
          </button>
        </div>
        <div className="image-right">
          <img
            className="content-right-image"
            src="https://media.istockphoto.com/id/1524816935/photo/human-resource-manager-looking-at-many-different-cv-resume.jpg?s=612x612&w=0&k=20&c=W50IdO4u9B6XjG3td3GpANSztqoX9uZVDEVg6B0196A="
            alt="Resume Optimization"
          />
        </div>
      </section>

      {/* 6️⃣ Stats Section */}
      <section className="stats-section">
        <div className="stat">
          <h3 className="stat-number">$300M+</h3>
          <p className="stat-label">Refined Offers</p>
        </div>
        <div className="stat">
          <h3 className="stat-number">10,000+</h3>
          <p className="stat-label">Optimized Resumes</p>
        </div>
        <div className="stat">
          <h3 className="stat-number">10,000+</h3>
          <p className="stat-label">Success Stories</p>
        </div>
      </section>
      <div className="home-template-section">
  <h2 className="home-template-title">Explore Our Templates</h2>

  <div className="home-template-grid">
    {templates.map((template) => (
      <div className="home-template-card" key={template.id}>
        <img
          src={template.img}
          alt={template.title}
          className="home-template-image"
        />
        <h3 className="home-template-card-title">{template.title}</h3>
        <p className="home-template-description">{template.desc}</p>
        <button className="home-template-btn">View Template</button>
      </div>
    ))}
  </div>

  <button className="home-show-more-btn">Show More</button>
</div>


      <div className="features-section">
        <h2 className="features-heading">Why Choose Smart Job Application?</h2>
        <p className="features-description">
          Our platform helps you streamline your job search with advanced tools,
          instant updates, and personalized recommendations.
        </p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              className="feature-card"
              key={index}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {feature.icon}
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-text">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* rating */}

      <div className="ratings-section">
        <h2 className="ratings-heading">Trusted by Professionals Worldwide</h2>
        <p className="ratings-description">
          Our platform is highly rated across top job networks by thousands of happy members.
        </p>

        <div className="ratings-grid">
          {ratingsData.map((item, index) => (
            <div
              className="rating-card"
              key={index}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <img src={item.logo} alt={item.name} className="rating-logo" />
              <h3 className="rating-name">{item.name}</h3>

              <div className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`star-icon ${i < Math.round(item.rating) ? "filled" : ""
                      }`}
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>

              <p className="rating-score">{item.rating} / 5</p>
              <p className="rating-members">
                {item.totalRatings.toLocaleString()} members rated
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="extracontent-hero-container">
        <div className="extracontent-hero-content">
          <h1 className="extracontent-hero-title">Limited Positions Available</h1>
          <p className="extracontent-hero-subtitle">
            No recruiters. No interviews. Just smart matches, real opportunities, and fair pay.
          </p>
          <button className="extracontent-apply-btn">Limited Positions – Apply Now</button>

          <div className="extracontent-rating">
            <div className="extracontent-icons">
              <span className="extracontent-google-icon">G</span>
              <span className="extracontent-trust-icon">T</span>
              <span className="extracontent-other-icon">O</span>
            </div>
            <span className="extracontent-stars">★★★★★</span>
            <span className="extracontent-review-text">4.6 from 6000+ reviews</span>
          </div>

          <div className="extracontent-as-seen-on">
            <p>As seen on</p>
            <div className="extracontent-logos">
              <span>Yahoo News</span>
              <span>BuzzFeed</span>
              <span>Business Insider</span>
              <span>Apple News</span>
              <span>Independent</span>
              <span>The New York Times</span>
            </div>
          </div>
        </div>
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
}


export default LandingPage;
