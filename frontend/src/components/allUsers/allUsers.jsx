import React, { useState, useEffect, use } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import './allUsers.css'

const AllUsers = () => {

  const [users, setUsers] = useState([])

  const allUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/users", {
        headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`


        }
      });
      console.log("All Users Data: ", res.data)
      setUsers(res.data.users)
    } catch (err) {
        const status = err.response?.status;
        const message = err.response?.data?.message;
  console.log("ERROR STATUS:", err.response?.status);
  console.log("ERROR DATA:", err.response?.data);
  if(status === 401) {
    alert("Unauthorized Access. Please log in again.");
    localStorage.removeItem("token");
    window.location.href = "/login";
  } else {
    alert(`Error: ${message || "Failed to fetch users."}`);
  }
}
  }
useEffect(() => {
  allUsers()
}, []);

   
  return (
    <>
     
      

      <h2 style={{textAlign:"center" , marginBottom:"20px" , color:"green"}}>All Users</h2>

      {users.map((user) => (
        <div key={user._id} className="user-card">
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p> 
          <p>password: {user.password} (Show Only in Dovelopment Phase)</p>
          <Link to={`/profile/${user._id}`}>View Profile</Link> 
          <Link to={`/edituser/${user._id}`} style={{marginLeft:"15px", color:"green"}}>Edit User</Link>
         {/* delete Button */}
          <button
  onClick={async () => {
    if (!window.confirm("Are you sure?")) return;

    try {
      const res = await axios.delete(
        `http://localhost:3000/user/${user._id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert(`${res.data.message}\nDeleted By: ${res.data.deletedBy}`);
      allUsers(); // refresh list

    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  }}
>
  Delete User
</button>

        </div>
      ))}

     

    </>
  )
}

export default AllUsers
