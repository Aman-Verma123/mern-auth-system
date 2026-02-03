import React from 'react'
import './Profile.css'
import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'


const Profile = () => {
const { id } = useParams();      // URL se id
const [user, setUser] = useState(null);
const [reviewText, setReviewText] = useState("");
const [reviewRating, setReviewRating] = useState("");
// const [reviews, setReviews] = useState([]);



const submitReview = async (e) => {
  e.preventDefault();

  try {
    await axios.post(
      `http://localhost:3000/profile/${user._id}/review`,
      {
        text: reviewText,
        rating: reviewRating
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    alert("Review added successfully");
 window.location.reload();
  // setReviews(prev => [...prev, res.data.review]);

    setReviewText("");
    setReviewRating("");

    // profile dubara load (new review ke sath)
   

  } catch (err) {
    alert(err.response?.data?.message || "Failed to add review");
  }
};



   
useEffect(() => {
  axios.get(`http://localhost:3000/profile/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  })
    .then(res => {
      setUser(res.data.user);
    })
     .catch(err => {

      const status = err.response?.status;
      const message = err.response?.data?.message;

      if (status === 403) {
        alert("Access Denied ❌ (Admin only)");
      } 
      else if (status === 401) {
        alert("Please login first");
      } 
      else {
        alert(message || "Something went wrong");
      }

      console.log("ERROR:", status, message);
    });
}, [id]);

  // Sample data (later JWT / API se aayega)
  if (!user) {
  return <h2 style={{ textAlign: "center" }}>Loading profile... </h2>
}


  return (
    <div className="profile-container">
      <div className="profile-card">
        
        <div className="profile-header">
          <div className="avatar">
            {user.name.charAt(0)}
          </div>
          <h2>{user.name}</h2>
          <p className="role" >{user.role}</p>
        </div>

        <div className="profile-details">
          <div className="detail">
            <span>Email</span>
            <p>{user.email}</p>
          </div>

          <div className="detail">
            <span>Student ID</span>
            <p>@{user.name}</p>
          </div>

          <div className="detail">
            <span>Course</span>
           <p>{user.course || "Tech Course"}</p>

          </div>

          <div className="detail">
            <span>Joined On</span>
            <p>{user.joinedOn || "01-01-2023"}</p>
          </div>
        </div>

       <Link to={`/edituser/${user._id}`} className="edit-btn ">Edit Profile</Link>
    
      </div>




{/* review form */}
{/* ADD REVIEW FORM */}
<form className="review-form" onSubmit={submitReview}>
  <h4>Add Feedback</h4>

  <textarea
    placeholder="Write feedback..."
    value={reviewText}
    onChange={(e) => setReviewText(e.target.value)}
    required
  />

  <select
    value={reviewRating}
    onChange={(e) => setReviewRating(e.target.value)}
    required
  >
    <option value="">Select Rating</option>
    <option value="5">⭐⭐⭐⭐⭐</option>
    <option value="4">⭐⭐⭐⭐</option>
    <option value="3">⭐⭐⭐</option>
    <option value="2">⭐⭐</option>
    <option value="1">⭐</option>
  </select>

  <button type="submit">Submit Review</button>
</form>






{/* REVIEWS SECTION */}
<div className="reviews-wrapper">
  <div className="reviews-section" style={ {marginTop:"70px", position: 'relative'} }>
  <h3>User Feedback</h3>
 
  {user.rating.length === 0 ? (
    <p className="no-review">No feedback yet</p>
  ) : (
    user.rating.map((review, index) => (
      <div className="review-card" key={review._id}>
        <div className="review-header">
          <span className="review-index">#{index + 1}</span>
          <span className="review-stars">
            ⭐ {review.rating}/5
          </span>
        </div>
        <p>Feedback  Message: </p>
        <p className="review-text">
          “{review.text}”
        </p>

        <span className="review-date">
          {new Date(review.createdAt).toLocaleDateString()}
        </span>
      </div>
    ))
  )}
</div>
</div>

      
    </div>

    
  )
}

export default Profile
