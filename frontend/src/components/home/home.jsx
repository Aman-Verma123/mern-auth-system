import React from 'react'
import './home.css'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="home">
      
      {/* Hero Section */}
      <section className="hero">
        <h1>Student Management System</h1>
        <p>
          Manage students, courses, attendance and performance — all in one place.
        </p>

        <div className="hero-buttons">
          <Link to="/login" className="btn primary">Login</Link>
          <Link to="/sign" className="btn secondary">Register</Link>
          <Link to="/allusers" className="btn secondary">All Users</Link>

        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Key Features</h2>

        <div className="feature-cards">
          <div className="card">
            <h3>Student Records</h3>
            <p>Add, update and manage student details easily.</p>
          </div>

          <div className="card">
            <h3>Authentication</h3>
            <p>Secure login using JWT authentication.</p>
          </div>

          <div className="card">
            <h3>Role Based Access</h3>
            <p>Admin, Teacher & Student dashboards.</p>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
