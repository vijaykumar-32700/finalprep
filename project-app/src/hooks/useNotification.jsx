// src/hooks/useNotification.jsx
import { useState, useEffect } from "react";

const useNotification = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Mock notification fetch
    setNotifications([
      { id: 1, message: "New event: Robotics Club" },
      { id: 2, message: "Your registration for Sports Day is confirmed" },
    ]);
  }, []);

  const clearNotifications = () => setNotifications([]);

  return { notifications, clearNotifications };
};

export default useNotification;