import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/components.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2>Admin Panel</h2>
      <ul>
        <li><NavLink to="/admin" end>Dashboard</NavLink></li>
        <li><NavLink to="/admin/events">Manage Events</NavLink></li>
        <li><NavLink to="/admin/clubs">Manage Clubs</NavLink></li>
        <li><NavLink to="/dashboard">Student View</NavLink></li>
      </ul>
    </aside>
  );
};

export default Sidebar;