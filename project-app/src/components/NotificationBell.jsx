import React from "react";
import useNotification from "../hooks/useNotification";
import "../styles/components.css";

const NotificationBell = () => {
  const {
    notifications,
    unreadCount,
    markAsRead,
    clearAll,
  } = useNotification();

  return (
    <div className="notification-bell">
      <button className="bell-icon">
        🔔 {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
      </button>

      {notifications.length > 0 && (
        <div className="notification-dropdown">
          <div className="dropdown-header">
            <h4>Notifications</h4>
            <button onClick={clearAll}>Clear All</button>
          </div>
          <ul>
            {notifications.map((n) => (
              <li
                key={n.id}
                onClick={() => markAsRead(n.id)}
                className={n.read ? "read" : "unread"}
              >
                {n.message}
                <small>{new Date(n.timestamp).toLocaleString()}</small>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;