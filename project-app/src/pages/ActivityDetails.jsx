import React from "react";
import { useParams } from "react-router-dom";
import "../styles/pages.css";

const ActivityDetails = () => {
  const { id } = useParams();

  // Placeholder activity data
  const activity = {
    title: "Tech Symposium",
    description: "An event that brings together innovators and developers.",
    date: "2025-12-01",
    location: "Auditorium",
    organizer: "Tech Club",
  };

  return (
    <div className="activity-details">
      <h2>{activity.title}</h2>
      <p>{activity.description}</p>
      <ul>
        <li><strong>Date:</strong> {activity.date}</li>
        <li><strong>Location:</strong> {activity.location}</li>
        <li><strong>Organizer:</strong> {activity.organizer}</li>
      </ul>
      <button className="btn-primary">Register</button>
    </div>
  );
};

export default ActivityDetails;