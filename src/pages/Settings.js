import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import "./BarChart/Settings.css";

const Settings = () => {
  const navigate = useNavigate(); // ✅ Initialize navigate

  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoUpdate: true,
  });

  const handleToggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const handleSave = () => {
    alert("Settings saved!");
  };

  return (
    <div className="settings-container">
      {/* Header with Back button */}
      <div className="settings-header">
        <h2>Settings</h2>
        <button className="back-btn" onClick={() => navigate(-1)}>
          ⬅️ Back
        </button>
      </div>

      <div className="settings-list">
        <div className="setting-item">
          <span>Notifications</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={() => handleToggle("notifications")}
            />
            <span className="slider round"></span>
          </label>
        </div>

        <div className="setting-item">
          <span>Dark Mode</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={() => handleToggle("darkMode")}
            />
            <span className="slider round"></span>
          </label>
        </div>

        <div className="setting-item">
          <span>Auto Update</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={settings.autoUpdate}
              onChange={() => handleToggle("autoUpdate")}
            />
            <span className="slider round"></span>
          </label>
        </div>
      </div>

      <div className="settings-actions">
        <button className="save-btn" onClick={handleSave}>
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default Settings;
