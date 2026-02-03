import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left */}
        <div className="footer-left">
          <h3>Student Management System</h3>
          <p>
            A MERN stack based project for managing students, users and roles
            securely with JWT authentication.
          </p>
        </div>

        {/* Center */}
        <div className="footer-center">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Login</li>
            <li>Profile</li>
          </ul>
        </div>

        {/* Right */}
        <div className="footer-right">
          <h4>Developer</h4>
          <p>Aman Verma</p>
          <p>Full Stack (MERN)</p>
          <p className="email">support@sms.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Student Management System | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
