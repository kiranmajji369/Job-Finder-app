import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import DashboardSidebar from "../components/DashboardSidebar";
import RecommendedJobs from "../components/RecommendedJobs";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const videoRef = useRef(null);

  const videoData = [
    {
      title: "Trump's Visa Announcement",
      duration: "3:14",
      url: "/videos/trump-visa-1.mp4",
      thumbnail: "/images/trump-visa-1.jpg",
    },
    {
      title: "Interview Tips For Freshers",
      duration: "5:10",
      url: "/videos/interviewtips.mp4",
      thumbnail: "/images/interviewtips1.png",
    },
    {
      title: "Build ATS Friendly Resume",
      duration: "12:10",
      url: "/videos/buildresume.mp4",
      thumbnail: "/images/atscore1.png",
    },
  ];


  const handleCompare = async () => {
    if (!resumeFile || !jobDescription.trim()) {
      alert("Please upload a resume and paste a job description.");
      return;
    }
    const formData = new FormData();
    formData.append("resume", resumeFile);
    formData.append("jobDescription", jobDescription);

    try {
      const res = await fetch("https://jobfinder-api.bedatatech.com/api/compare-resume", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data?.results) {
        navigate("/compare-result", {
          state: { results: data.results, jobDescription },
        });
      } else {
        alert("No results received from server.");
      }
    } catch (err) {
      console.error("❌ Comparison failed:", err);
      alert("Comparison failed. Please try again.");
    }
  };

  const handleExitVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause(); // Stop playback
      videoRef.current.currentTime = 0; // Reset to start
    }
    setShowVideoModal(false);
    setCurrentVideoUrl(""); // Close modal
  };

  return (
    <div className="dashboard-container">
      <DashboardSidebar />
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Resume Match Assistant</h1>
            <p className="dashboard-subtitle">
              Quickly align your resume with your dream job
            </p>
          </div>
        </header>

        {/* Steps */}
        <section className="steps-grid">
          <div className="step-card">
            <h2 className="step-title">Upload Resume</h2>

            {/* Hidden File Input */}
            <input
              id="resumeUpload"
              className="step-input"
              type="file"
              accept="application/pdf"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setResumeFile(file);
                  setFileName(file.name); // ✅ show filename inside label
                }
              }}
            />

            {/* Label shows filename if selected, else default text */}
            <label htmlFor="resumeUpload" className="file-label">
              {fileName ? ` ${fileName}` : "Click to select PDF file"}
            </label>
          </div>


          <div className="step-card">
            <h2 className="step-title">Paste Job Description</h2>
            <textarea
              rows="6"
              placeholder="Paste job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="step-text-area"
            />
          </div>

          <div className="step-card compare-card">
            {/* <h2 className="step-title">Compare</h2> */}
            <button className="compare-btn" onClick={handleCompare}>
              Compare
            </button>
          </div>
        </section>

        {/* Recommended Jobs */}
        <section className="recommended-section">
          <RecommendedJobs />
        </section>

        {/* Learn & Improve */}
        <section className="learn-section">
          <h2 className="learn-title">🎥 Learn & Improve</h2>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {videoData.map((video, idx) => {
              return (
                <SwiperSlide key={idx}>
                  <div className="video-card">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      onError={(e) => (e.target.src = "/images/default-thumbnail.jpg")}
                    />
                    <div className="video-info">
                      <h3>{video.title}</h3>
                      <p>{video.duration}</p>
                      <button
                        onClick={() => {
                          setCurrentVideoUrl(video.url);
                          setShowVideoModal(true);
                        }}
                      >
                        Watch Video
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}

          </Swiper>
        </section>

        {/* Video Modal */}
        {showVideoModal && (
          <div className="video-modal">
            <div className="video-overlay" onClick={handleExitVideo}></div>
            <div className="video-content">
              <button className="close-btn" onClick={handleExitVideo}>
                Pause
              </button>
              {currentVideoUrl && ( // ✅ Only render if URL exists
                <video ref={videoRef} src={currentVideoUrl} controls autoPlay />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
