import React, { useState } from "react";
import "./SettingPage.css";

const SettingsPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    notifications: true,
    darkMode: false,
  });

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="settings-page">
      {/* Header */}
      <header className="settings-header">
        <h1>⚙️ Settings</h1>
        <p>Manage your JobFinder account preferences</p>
      </header>

      {/* Profile Settings */}
      <section className="settings-section">
        <h2>👤 Profile Settings</h2>
        <label>
          Full Name:
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        <label>
          Email Address:
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
      </section>

      {/* Notification Settings */}
      <section className="settings-section">
        <h2>🔔 Notifications</h2>
        <label className="switch-label">
          <input
            type="checkbox"
            name="notifications"
            checked={formData.notifications}
            onChange={handleChange}
          />
          Enable Job Alerts
        </label>
      </section>

      {/* Privacy & Security */}
      <section className="settings-section">
        <h2>🔒 Privacy & Security</h2>
        <label className="switch-label">
          <input
            type="checkbox"
            name="darkMode"
            checked={formData.darkMode}
            onChange={handleChange}
          />
          Enable Dark Mode
        </label>
      </section>

      {/* Save Button */}
      <div className="save-btn-container">
        <button className="save-btn" onClick={handleSave}>
          💾 Save Changes
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
