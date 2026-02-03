import React from "react";
import "./about.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About Student Management System</h1>
        <p>
          A smart and simple platform to manage students, courses, and academic
          records efficiently.
        </p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>📘 What is This System?</h2>
          <p>
            Student Management System (SMS) is a web-based application designed
            to manage student data, courses, roles, and academic information in
            one place. It helps institutions save time and reduce manual work.
          </p>
        </section>

        <section className="about-section">
          <h2>🎯 Key Features</h2>
          <ul>
            <li>Student & Admin role-based access</li>
            <li>Secure login & authentication</li>
            <li>View and manage student profiles</li>
            <li>Course and student data management</li>
            <li>Fast, responsive & user-friendly UI</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>⚙️ Technologies Used</h2>
          <div className="tech-list">
            <span>React</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MongoDB</span>
            <span>JWT</span>
          </div>
        </section>

        <section className="about-section">
          <h2>🚀 Our Goal</h2>
          <p>
            Our goal is to build a reliable and scalable system that makes
            student data management simple, secure, and efficient for
            educational institutions.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
