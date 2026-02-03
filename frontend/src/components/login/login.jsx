import axios from "axios";
import React, { useState } from 'react'
import './login.css'
import { Link , useNavigate} from 'react-router-dom'
const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

 
const handleSubmit = async (e) => {

  try{
    e.preventDefault();
    const res = await axios.post("http://localhost:3000/login", {
      email,
      password,
      
    });
    console.log(res.data);
    // alert("Login Successful", res.data.message);
    alert(
  `Login Successful!\nName: ${res.data.user.name}\nEmail: ${res.data.user.email}`
);
// alert(`Token saved to localStorage: ${res.data.token}`);
navigate("/");

localStorage.setItem('token', res.data.token);

    setEmail('');
    setPassword('');
  //  set token in local storage

  }catch(err){
    console.log(err);
    alert("Login Failed: " + err.response.data.message);
        setEmail('');
    setPassword('');
  }



}

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        <p className="login-subtitle">Welcome back! Please login to your account.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn" >
            Login
          </button>
        </form>

        <p className="register-text">
          Don’t have an account? <span><Link to="/sign">Sign Up</Link></span>
        </p>
      </div>
    </div>
  )
}

export default Login
