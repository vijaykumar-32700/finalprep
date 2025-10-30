import React from "react";
import { Link } from "react-router-dom";
import "../styles/pages.css";

const Home = () => {
  return (
    <section className="home-page">
      <div className="hero-section">
        <h1>Welcome to the Student Activities Platform 🎓</h1>
        <p>
          Discover, join, and manage extracurricular activities designed to enrich your campus experience.
        </p>
        <div className="hero-buttons">
          <Link to="/activities" className="btn-primary">Explore Activities</Link>
          <Link to="/login" className="btn-secondary">Login</Link>
        </div>
      </div>
    </section>
  );
};

export default Home;