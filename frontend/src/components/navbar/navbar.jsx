import React from 'react'
import './navbar.css'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  
  const token = localStorage.getItem("token")

const handleLogOut = () => {
  localStorage.removeItem("token")
  window.location.reload()
  alert("Logged Out Successfully")
  navigate("/")

  }

  const location = useLocation()
  return (
    <div className="navbar">
      <div className="logo">Student Management System</div>
      <div className="nav_items">
      
     {location.pathname !== "/" && ( <Link to="/">Home</Link> )}
        {/* <Link to="/profile">Profile</Link> */}
        <Link to="/about">About</Link>
       <>
        {token ? (
          <>
        <button onClick={handleLogOut} className='logout-btn'>Log Out</button>
        </>) : (
          <>
           <Link to="/sign">Sign In</Link>
           <Link to="/login">Login</Link>
          </>

        )}
   </>
        



      </div>
    </div>
  )
}

export default Navbar
