import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Chart from "../components/Chart";
import "../styles/pages.css";

const AdminPanel = () => {
  const [events, setEvents] = useState([
    { name: "Tech Symposium", participants: 120 },
    { name: "Football", participants: 80 },
    { name: "Dance Fest", participants: 60 },
  ]);

  return (
    <div className="admin-layout">
      <Sidebar />
      <main className="admin-content">
        <h2>Admin Dashboard</h2>
        <Chart data={events} />
      </main>
    </div>
  );
};

export default AdminPanel;