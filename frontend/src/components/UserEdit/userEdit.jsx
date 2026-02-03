import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./userEdit.css";

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // 👉 simple states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  // 👉 user data fetch
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/profile/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          }
        );

        // pehle se saved data set
        setName(res.data.user.name);
        setEmail(res.data.user.email);
        setRole(res.data.user.role);

      } catch (err) {
        console.log(err);
        alert("Not authorized or user not found");
        navigate("/login");
      }
    };

    fetchUser();
  }, [id, navigate]);

  // 👉 submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        `http://localhost:3000/user/${id}`,
        {
          name,
          email,
          role
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert(res.data.message);
      navigate("/allusers");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="edit-container">
      <form className="edit-card" onSubmit={handleSubmit}>
        <h2>Edit User</h2>

        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
          <option value="student">Student</option>
        </select>

        <button type="submit">Update User</button>
      </form>
    </div>
  );
};

export default UserEdit;
