import React from "react";
import DashboardStats from "../components/DashboardStats";
import NotificationBell from "../components/NotificationBell";
import "../styles/pages.css";

const Dashboard = () => {
  const stats = [
    { label: "Registered Events", value: 4 },
    { label: "Completed", value: 2 },
    { label: "Achievements", value: 3 },
  ];

  const notifications = [
    "Football Tournament registration confirmed!",
    "New event: Hackathon 2025",
  ];

  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <h2>Your Dashboard</h2>
        <NotificationBell notifications={notifications} />
      </div>

      <DashboardStats stats={stats} />

      <div className="dashboard-section">
        <h3>Recent Activities</h3>
        <ul className="dashboard-list">
          <li>Football Tournament - Registered</li>
          <li>Robotics Workshop - Completed</li>
        </ul>
      </div>
    </section>
  );
};

export default Dashboard;