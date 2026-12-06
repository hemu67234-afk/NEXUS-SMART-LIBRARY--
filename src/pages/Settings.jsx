import { useEffect, useState } from "react";

import {
  Settings as SettingsIcon,
  User,
  Library,
  Bell,
  Palette,
  Save,
  RotateCcw
} from "lucide-react";

const STORAGE_KEY = "nexus_library_settings";

const defaultSettings = {
  adminName: "Library Administrator",
  email: "admin@nexuslibrary.com",
  libraryName: "NEXUS Smart Library",
  contactNumber: "",
  address: "",
  notifications: true,
  compactMode: false
};

function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      );

      return {
        ...defaultSettings,
        ...(saved || {})
      };
    } catch {
      return defaultSettings;
    }
  });

  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    if (!savedMessage) return;

    const timeout = setTimeout(() => {
      setSavedMessage("");
    }, 2500);

    return () => clearTimeout(timeout);
  }, [savedMessage]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(settings)
    );

    setSavedMessage("Settings saved successfully.");
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Reset all settings to their default values?"
    );

    if (!confirmed) return;

    setSettings(defaultSettings);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultSettings)
    );

    setSavedMessage("Settings restored to defaults.");
  };

  return (
    <div className="settings-page">

      <div className="page-heading">
        <div>
          <h1>Settings</h1>
          <p>
            Manage your library information and preferences.
          </p>
        </div>

        <SettingsIcon size={25} />
      </div>

      {savedMessage && (
        <div className="settings-success">
          {savedMessage}
        </div>
      )}

      <form onSubmit={handleSave}>

        <div className="settings-section">

          <div className="settings-section-heading">
            <User size={21} />
            <div>
              <h2>Administrator Profile</h2>
              <p>Manage administrator contact information.</p>
            </div>
          </div>

          <div className="settings-form-grid">

            <label>
              Administrator Name

              <input
                type="text"
                name="adminName"
                value={settings.adminName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email Address

              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                required
              />
            </label>

          </div>
        </div>

        <div className="settings-section">

          <div className="settings-section-heading">
            <Library size={21} />

            <div>
              <h2>Library Information</h2>
              <p>Configure basic library details.</p>
            </div>
          </div>

          <div className="settings-form-grid">

            <label>
              Library Name

              <input
                type="text"
                name="libraryName"
                value={settings.libraryName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Contact Number

              <input
                type="tel"
                name="contactNumber"
                placeholder="Enter contact number"
                value={settings.contactNumber}
                onChange={handleChange}
              />
            </label>

            <label className="settings-full-width">
              Library Address

              <textarea
                name="address"
                rows="3"
                placeholder="Enter library address"
                value={settings.address}
                onChange={handleChange}
              />
            </label>

          </div>
        </div>

        <div className="settings-section">

          <div className="settings-section-heading">
            <Bell size={21} />

            <div>
              <h2>Notifications</h2>
              <p>Manage notification preferences.</p>
            </div>
          </div>

          <label className="settings-toggle">
            <span>
              <strong>Enable Notifications</strong>
              <small>
                Keep notification preferences enabled.
              </small>
            </span>

            <input
              type="checkbox"
              name="notifications"
              checked={settings.notifications}
              onChange={handleChange}
            />
          </label>

        </div>

        <div className="settings-section">

          <div className="settings-section-heading">
            <Palette size={21} />

            <div>
              <h2>Display Preferences</h2>
              <p>Choose your dashboard display preference.</p>
            </div>
          </div>

          <label className="settings-toggle">
            <span>
              <strong>Compact Mode</strong>
              <small>
                Save your preference for a compact layout.
              </small>
            </span>

            <input
              type="checkbox"
              name="compactMode"
              checked={settings.compactMode}
              onChange={handleChange}
            />
          </label>

        </div>

        <div className="settings-actions">

          <button
            type="button"
            className="filter-button"
            onClick={handleReset}
          >
            <RotateCcw size={17} />
            Reset Defaults
          </button>

          <button
            type="submit"
            className="primary-button"
          >
            <Save size={17} />
            Save Settings
          </button>

        </div>

      </form>

    </div>
  );
}

export default Settings;