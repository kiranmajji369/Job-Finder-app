import React, { useState } from "react";
import "./NotificationPage.css";

const NotificationPage = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      message: "Your job application for 'Frontend Developer' has been received.",
      timestamp: new Date("2025-08-14T10:24:00")
    },
    {
      id: 2,
      message: "Interview scheduled for 'Backend Developer' on Aug 20, 2025.",
      timestamp: new Date("2025-08-15T14:50:00")
    },
    {
      id: 3,
      message: "Your profile was viewed by 5 recruiters today.",
      timestamp: new Date("2025-08-16T08:15:00")
    },
    {
      id: 4,
      message: "New job matching your skills: React Developer at XYZ Ltd.",
      timestamp: new Date("2025-08-16T09:45:00")
    },
    {
      id: 5,
      message: "Application for 'UI/UX Designer' has been shortlisted.",
      timestamp: new Date("2025-08-16T11:20:00")
    },
    {
      id: 6,
      message: "Reminder: Complete your profile for better job matches.",
      timestamp: new Date("2025-08-16T12:05:00")
    }
  ]);

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((note) => note.id !== id));
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diffMs = now - timestamp;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
    } else if (diffHours > 0) {
      return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    } else if (diffMins > 0) {
      return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`;
    } else {
      return "Just now";
    }
  };

  const formatDateTime = (timestamp) => {
    return timestamp.toLocaleString([], {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="notification-page">
      <div className="notification-sub-page">
        <h1 className="page-title">📢 Notifications</h1>
      </div>
      <div className="notification-list">
        {notifications.length > 0 ? (
          notifications.map((note) => (
            <div key={note.id} className="notification-card slide-in">
              <div className="notification-content">
                <p className="message">{note.message}</p>
                <div className="timestamp">
                  <span>{formatDateTime(note.timestamp)}</span> • <span>{formatTimeAgo(note.timestamp)}</span>
                </div>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteNotification(note.id)}
              >
                ❌ Delete
              </button>
            </div>
          ))
        ) : (
          <p className="empty-message">No new notifications.</p>
        )}
      </div>
    </div>
  );
};

export default NotificationPage;
