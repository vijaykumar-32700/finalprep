import React from "react";
import "../styles/components.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Student Activities Platform. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
