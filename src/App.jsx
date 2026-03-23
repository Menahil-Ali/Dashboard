import { useState } from "react";
import "./App.css";

// Static profile data
const PROFILE = {
  name: "Syed Zain",
  email: "zain@example.com",
  role: "Frontend Developer",
  joined: "January 2024",
};

// Static orders data
const ORDERS = [
  { id: 1, item: "Wireless Headphones", date: "2024-01-10", status: "Delivered" },
  { id: 2, item: "Mechanical Keyboard",  date: "2024-02-14", status: "Delivered" },
  { id: 3, item: "USB-C Hub",            date: "2024-03-05", status: "Pending"   },
  { id: 4, item: "Webcam HD",            date: "2024-03-20", status: "Shipped"   },
];

// Tab names
const TABS = ["Profile", "Settings", "Orders"];

function App() {
  // Active tab controlled by state
  const [activeTab, setActiveTab] = useState("Profile");

  // Settings form fields
  const [settings, setSettings] = useState({
    username: "SyedZain",
    notifications: true,
    darkMode: false,
  });

  // Update settings fields on change
  const handleSettingChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="app">
      <h1 className="title">Dashboard</h1>

      {/* ── Tab Buttons ── */}
      <div className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      <div className="tab-content">

        {/* ── Profile Tab ── */}
        {activeTab === "Profile" && (
          <div className="profile-section">
            {/* Avatar */}
            <div className="avatar">{PROFILE.name.charAt(0)}</div>
            <h2 className="profile-name">{PROFILE.name}</h2>
            <p className="profile-role">{PROFILE.role}</p>

            <div className="info-list">
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">{PROFILE.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Role</span>
                <span className="info-value">{PROFILE.role}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Joined</span>
                <span className="info-value">{PROFILE.joined}</span>
              </div>
            </div>
          </div>
        )}

        {/* ── Settings Tab ── */}
        {activeTab === "Settings" && (
          <div className="settings-section">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                name="username"
                value={settings.username}
                onChange={handleSettingChange}
              />
            </div>

            <div className="form-group">
              <label>Email Notifications</label>
              <label className="toggle-label">
                <input
                  type="checkbox"
                  name="notifications"
                  checked={settings.notifications}
                  onChange={handleSettingChange}
                />
                <span className="toggle-text">
                  {settings.notifications ? "Enabled" : "Disabled"}
                </span>
              </label>
            </div>

            <div className="form-group">
              <label>Dark Mode</label>
              <label className="toggle-label">
                <input
                  type="checkbox"
                  name="darkMode"
                  checked={settings.darkMode}
                  onChange={handleSettingChange}
                />
                <span className="toggle-text">
                  {settings.darkMode ? "On" : "Off"}
                </span>
              </label>
            </div>
          </div>
        )}

        {/* ── Orders Tab ── */}
        {activeTab === "Orders" && (
          <div className="orders-section">
            <p className="orders-count">{ORDERS.length} orders found</p>
            <table className="orders-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Item</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {ORDERS.map((order, index) => (
                  <tr key={order.id}>
                    <td>{index + 1}</td>
                    <td>{order.item}</td>
                    <td>{order.date}</td>
                    <td>
                      <span className={`status status-${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
