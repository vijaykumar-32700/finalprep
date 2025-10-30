import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerActivity } from "../utils/api";
import "../styles/forms.css";

const RegisterActivity = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    description: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!formData.title || !formData.category || !formData.date) {
      setError("All required fields must be filled.");
      return;
    }

    try {
      const res = await registerActivity(formData);
      if (res.success) {
        setMessage("Activity registered successfully!");
        setTimeout(() => navigate("/dashboard"), 2000);
      } else {
        setError("Failed to register activity.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while registering activity.");
    }
  };

  return (
    <div className="form-page">
      <form className="activity-form" onSubmit={handleSubmit}>
        <h2>Register a New Activity</h2>

        {error && <div className="error">{error}</div>}
        {message && <div className="success">{message}</div>}

        <label>Activity Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter activity title"
          required
        />

        <label>Category *</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          <option value="Sports">Sports</option>
          <option value="Cultural">Cultural</option>
          <option value="Technical">Technical</option>
          <option value="Literary">Literary</option>
        </select>

        <label>Date *</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the activity"
        />

        <button type="submit" className="btn-primary">
          Submit
        </button>

        <p className="form-text">
          Go back to{" "}
          <span onClick={() => navigate("/dashboard")} className="link">
            Dashboard
          </span>
        </p>
      </form>
    </div>
  );
};

export default RegisterActivity;