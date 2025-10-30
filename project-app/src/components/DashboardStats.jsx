import React from "react";
import "../styles/components.css";

const DashboardStats = ({ stats }) => {
  return (
    <div className="dashboard-stats">
      {stats.map((item, index) => (
        <div key={index} className="stat-box">
          <h4>{item.label}</h4>
          <p>{item.value}</p>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;