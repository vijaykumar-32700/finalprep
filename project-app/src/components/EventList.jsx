import React from "react";
import ActivityCard from "./ActivityCard";

const EventList = ({ events }) => {
  if (!events || events.length === 0) {
    return <p>No upcoming events available.</p>;
  }

  return (
    <div className="activities-grid">
      {events.map((event) => (
        <ActivityCard
          key={event.id}
          title={event.title}
          description={event.description}
          date={event.date}
        />
      ))}
    </div>
  );
};

export default EventList;