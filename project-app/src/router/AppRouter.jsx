import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Home from "../pages/Home";
import Activities from "../pages/Activities";
import ActivityDetails from "../pages/ActivityDetails";
import Dashboard from "../pages/Dashboard";
import RegisterActivity from "../pages/RegisterActivity";
import AdminPanel from "../pages/AdminPanel";
import Login from "../pages/Login";
import Profile from "../pages/Profile";

const AppRouter = () => (
  <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/activities" element={<Activities />} />
      <Route path="/activities/:id" element={<ActivityDetails />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/register" element={<RegisterActivity />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
    <Footer />
  </Router>
);

export default AppRouter;