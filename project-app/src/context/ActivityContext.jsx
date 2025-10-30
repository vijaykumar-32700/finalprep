import React, { createContext, useState, useEffect } from "react";

export const ActivityContext = createContext();

const ActivityProvider = ({ children }) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated API fetch
    setTimeout(() => {
      const sampleActivities = [
        { id: 1, title: "Hackathon", date: "2025-11-12", participants: 120 },
        { id: 2, title: "Music Fest", date: "2025-12-03", participants: 80 },
      ];
      setActivities(sampleActivities);
      setLoading(false);
    }, 1000);
  }, []);

  const addActivity = (newActivity) => {
    setActivities((prev) => [...prev, { id: Date.now(), ...newActivity }]);
  };

  const deleteActivity = (id) => {
    setActivities((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <ActivityContext.Provider
      value={{ activities, addActivity, deleteActivity, loading }}
    >
      {children}
    </ActivityContext.Provider>
  );
};

export default ActivityProvider;