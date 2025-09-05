import React, { useState } from "react";
import "./devicePage.css";


const devicesData = [
  {
    id: 1,
    name: "Tracking Device A1",
    status: "Active",
    location: "123 Main Street, New York, NY, USA",
    jobsApplied: 12,
    lastUpdate: "2 mins ago",
  },
  {
    id: 2,
    name: "Tracking Device B5",
    status: "Inactive",
    location: "456 Sunset Blvd, Los Angeles, CA, USA",
    jobsApplied: 5,
    lastUpdate: "10 mins ago",
  },
  {
    id: 3,
    name: "Tracking Device C9",
    status: "Active",
    location: "789 Elm Street, Dallas, TX, USA",
    jobsApplied: 8,
    lastUpdate: "5 mins ago",
  },
];

export default function DevicePage() {
  const [selectedDevice, setSelectedDevice] = useState(devicesData[0]);

  return (
    <div className="device-page">
      {/* Sidebar - Device List */}
      <aside className="device-sidebar">
        <h2 className="sidebar-title">📡 Devices</h2>
        <ul>
          {devicesData.map((device) => (
            <li
              key={device.id}
              className={`device-item ${
                selectedDevice.id === device.id ? "active" : ""
              }`}
              onClick={() => setSelectedDevice(device)}
            >
              {device.name}
              <span
                className={`status-dot ${
                  device.status === "Active" ? "online" : "offline"
                }`}
              ></span>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="device-details">
        <h2 className="device-title">{selectedDevice.name}</h2>
        <div className="details-grid">
          <div className="card">
            <h3>Status</h3>
            <p
              className={
                selectedDevice.status === "Active"
                  ? "status-active"
                  : "status-inactive"
              }
            >
              {selectedDevice.status}
            </p>
          </div>

          <div className="card">
            <h3>Jobs Applied</h3>
            <p>{selectedDevice.jobsApplied} Jobs</p>
          </div>

          <div className="card">
            <h3>Location</h3>
            <p>{selectedDevice.location}</p>
          </div>

          <div className="card">
            <h3>Last Update</h3>
            <p>{selectedDevice.lastUpdate}</p>
          </div>
        </div>

        {/* Interactive Actions */}
        <div className="actions">
          <button className="btn btn-green">🔄 Refresh</button>
          <button className="btn btn-blue">📍 Locate</button>
          <button className="btn btn-red">⛔ Disable</button>
        </div>
      </main>
    </div>
  );
}
