// src/components/DashboardSidebar.js
import React from "react";
import "./DashboardSidebar.css";
import { Link, useLocation } from "react-router-dom";
import {
  FaBriefcase,
  FaRegComments,
  FaBrain,
  FaRegFileAlt,
  FaGift,
  FaBell,
  FaTabletAlt,
  FaQuestionCircle,
  FaCog,
} from "react-icons/fa";

function DashboardSidebar() {
  const location = useLocation();

  const topNav = [
    { name: "Jobs", icon: <FaBriefcase />, path: "/dashboard" },
    {
      name: "Resume Builder",
      icon: <FaRegComments />,
      path: "https://cv-builder.bedatatech.com/",
      external: true,
    },
    { name: "Interview Prep", icon: <FaBrain />, path: "/interview-prep" },
    { name: "Documents", icon: <FaRegFileAlt />, path: "/documents" },
  ];

  const bottomNav = [
    { icon: <FaGift />, path: "/RewardsPage" },
    { icon: <FaBell />, path: "/NotificationPage" },
    { icon: <FaTabletAlt />, path: "/devicePage" },
    { icon: <FaQuestionCircle />, path: "/Helpage" },
    { icon: <FaCog />, path: "/SettingPage" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="dashboard-sidebar">
      {/* Top navigation */}
      <div className="dashboard-sidebar-top">
        {topNav.map((item) =>
          item.external ? (
            <a
              key={item.name}
              href={item.path}
              target="_blank"
              rel="noopener noreferrer"
              className="dashboard-icon"
            >
              <div className="dashboard-icon-img">{item.icon}</div>
              <span className="dashboard-icon-label">{item.name}</span>
            </a>
          ) : (
            <Link
              key={item.name}
              to={item.path}
              className={`dashboard-icon ${isActive(item.path) ? "active" : ""}`}
            >
              <div className="dashboard-icon-img">{item.icon}</div>
              <span className="dashboard-icon-label">{item.name}</span>
            </Link>
          )
        )}
      </div>

      {/* Bottom navigation */}
      <div className="dashboard-sidebar-bottom">
        {bottomNav.map((item, idx) => (
          <Link
            key={idx}
            to={item.path}
            className="dashboard-bottom-icon"
          >
            {item.icon}
          </Link>
        ))}
      </div>
    </aside>
  );
}

export default DashboardSidebar;
