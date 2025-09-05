import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FiFilter } from 'react-icons/fi';
import CompareOptimizeModal from './CompareOptimizeModal';
import EnhancedFilterDrawer from './EnhancedFilterDrawer';
import './RecommendedJobs.css';

const dummyJobs = [
  {
    job_id: '1',
    job_title: 'Frontend Developer',
    employer_name: 'TechCorp',
    job_description: 'We are looking for a React developer...',
    matchPercentage: 85,
    job_type: 'Full-time',
    experience_level: 'Entry',
    category: 'Recommended',
  },
  {
    job_id: '2',
    job_title: 'DevOps Engineer',
    employer_name: 'Cloud9',
    job_description: 'AWS, Terraform, CI/CD, and Docker experience required...',
    matchPercentage: 72,
    job_type: 'Remote',
    experience_level: 'Mid',
    category: 'Liked',
  },
  {
    job_id: '3',
    job_title: 'Full Stack Developer',
    employer_name: 'InnovateX',
    job_description: 'Work with MERN stack to build scalable applications...',
    matchPercentage: 64,
    job_type: 'Part-time',
    experience_level: 'Senior',
    category: 'Applied',
  },
  {
    job_id: '4',
    job_title: 'Data Engineer',
    employer_name: 'DataCorp',
    job_description: 'Build and maintain data pipelines...',
    matchPercentage: 78,
    job_type: 'Hybrid',
    experience_level: 'Mid',
    category: 'External',
  },
];

const RecommendedJobs = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [jobs, setJobs] = useState(dummyJobs);
  const [filters, setFilters] = useState({
    jobType: 'All',
    experienceLevel: 'All',
    activeTab: 'Recommended',
  });
  const [loadingId, setLoadingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const toggleFilters = () => setShowFilters(!showFilters);

  const handleSort = () => {
    const sorted = [...jobs].sort((a, b) => b.matchPercentage - a.matchPercentage);
    setJobs(sorted);
    toast.success('Sorted by match percentage');
  };

  const handleCustomizeResume = (job) => {
    setSelectedJob(job);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
    setShowModal(false);
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesJobType =
      filters.jobType === 'All' || job.job_type.toLowerCase() === filters.jobType.toLowerCase();
    const matchesExperience =
      filters.experienceLevel === 'All' || job.experience_level.toLowerCase() === filters.experienceLevel.toLowerCase();
    const matchesTab = job.category === filters.activeTab;
    return matchesJobType && matchesExperience && matchesTab;
  });

  return (
       <div className="jobs-container">
      {/* Main Jobs Area */}
      <div className="jobs-main">
        <div className="jobs-header">
          <h1 className="jobs-title">🎯 Recommended Jobs</h1>
          <div className="jobs-header-buttons">
            <button onClick={handleSort} className="btn-primary">
              Sort by Match
            </button>
            <button onClick={toggleFilters} className="btn-secondary">
              <FiFilter className="filter-icon" />
              Filters
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="jobs-tabs">
          {["Recommended", "Liked", "Applied", "External"].map((tab) => (
            <button
              key={tab}
              className={`tab-button ${
                filters.activeTab === tab ? "active" : ""
              }`}
              onClick={() =>
                setFilters((prev) => ({ ...prev, activeTab: tab }))
              }
            >
              {tab}
            </button>
          ))}
        </div>

        {filteredJobs.map((job) => (
          <div key={job.job_id} className="job-card">
            <h2 className="job-title">{job.job_title}</h2>
            <p className="job-company">{job.employer_name}</p>
            <p className="job-description">
              {job.job_description.slice(0, 150)}...
            </p>

            <p className="job-match">
              ✅ Match Score: {job.matchPercentage}%
            </p>

            <a href="#" className="btn-apply">
              Apply Now
            </a>

            {/* <button
              onClick={() => handleCustomizeResume(job)}
              className="btn-customize"
              disabled={loadingId === job.job_id}
            >
              {loadingId === job.job_id
                ? "Optimizing..."
                : "Customize Your Resume for More Score"}
            </button> */}
          </div>
        ))}
      </div>

      {/* Enhanced Filter Drawer */}
      <EnhancedFilterDrawer
        showFilters={showFilters}
        toggleFilters={toggleFilters}
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      {/* Modal Popup */}
      {showModal && selectedJob && (
        <CompareOptimizeModal
          job={selectedJob}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default RecommendedJobs;