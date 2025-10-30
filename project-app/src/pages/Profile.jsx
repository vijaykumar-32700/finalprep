import React from "react";
import "../styles/pages.css";

const Profile = () => {
  const user = {
    name: "John Doe",
    email: "john.doe@student.edu",
    department: "Computer Science",
    joined: "2023-08-21",
  };

  return (
    <section className="profile-page">
      <h2>Your Profile</h2>
      <div className="profile-card">
        <h3>{user.name}</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Department:</strong> {user.department}</p>
        <p><strong>Joined:</strong> {user.joined}</p>
      </div>
    </section>
  );
};

export default Profile;