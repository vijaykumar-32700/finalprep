import React from "react";
import "../styles/components.css";

const ActivityCard = ({ title, description, date, onRegister }) => {
  return (
    <div className="activity-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="activity-date">{date}</span>
      {onRegister && (
        <button className="btn-primary" onClick={onRegister}>
          Register
        </button>
      )}
    </div>
  );
};

export default ActivityCard;