import axios from "axios";

import React, { useState } from 'react'
import './sign.css'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';


const SignUp = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')


  const navigate = useNavigate(); // ✅ yahan

  const handleSubmit =async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/signup", {
        name,
        email,
        password,
        role,
      });
      console.log(res.data);
      console.log("User registered successfully");
      alert("Signup successful! You can now log in.");
      setName('');
      setEmail('');
      setPassword('');
      setRole('student');

      setTimeout(() => {
        navigate('/login');
      }, 2000);


  } catch (error) {
  console.log("Signup error:", error.response?.data || error.message);
    alert("Signup failed: " + (error.response?.data?.message || "Server error"));
  }}

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Create Account</h2>
        <p className="signup-subtitle">
          Register to access the Student Management System
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              autoComplete="name"
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              autoComplete="new-password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>

        <p className="login-text">
          Already have an account? <span><Link to="/login">Login</Link></span>
        </p>
        
       
      </div>
    </div>
  )
}

export default SignUp
