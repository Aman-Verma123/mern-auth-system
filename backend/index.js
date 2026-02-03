const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require('mongoose');
const User = require('./userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authMiddleware = require("./authMiddleware");
const authorizeRole = require("./authrole");
const Review = require('./review');
const dotenv = require('dotenv');
dotenv.config();
// mongoose.connect('mongodb://localhost:27017/mydatabase', console.log("Connected to MongoDB"));
// mongoose.connect('mongodb+srv://amanwebsitedeveloper_db_user:@aman1807@student-management-syst.fpa3iv0.mongodb.net/');
mongoose.connect(
  process.env.mongoURL
)
.then(() => console.log("Connected to MongoDB Atlas"))
.catch(err => console.log("MongoDB connection error: ", err));
app.use(cors());
app.use(express.json()); // 👈 very important

// app.post("/login", (req, res) => {
//   const { email, password } = req.body;
//   const user = User.findOne({ email: email });

//   console.log(req.body);

//   res.json({
//     success: true,
//     message: `${user.name}Login successful, User: ${user.name} (${user.email})`,
//     user: { email: user.email, role: user.role, name: user.name },
//   });
// });
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }); // ✅ await

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User not found"
    });
  }

  // comparing hashed password with bcrypt
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({
      success: false,
      message: "Invalid password"
    });
  }

  // (abhi simple check, baad me bcrypt)
  // if (user.password !== password) {
  //   return res.status(400).json({
  //     success: false,
  //     message: "Invalid password"
  //   });
  // }

 const token = jwt.sign(
  { id: user._id, email: user.email, role: user.role, name: user.name },
  'your_jwt_secret', { expiresIn: '1h' }

 )
 console.log("User Logged In: ", user, "Token generated : ", token);

// decode token data:
// const decoded = jwt.verify(token, 'your_jwt_secret');
// console.log("Decoded Token Data: ", decoded);
//     req.user = decoded;
  res.json({
    success: true,
    message: `Login successful`,
    token,
    
    user: {
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});




// new user stored in db
app.post("/signup",  async(req, res) => {
  const { name, email, password, role } = req.body;
  // finding exist email
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return  res.status(400).json({ success: false, message: "Email already exists" });
  }
  // hashing password using bcrypt before storing in db
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({name, email, password: hashedPassword, role});
  await newUser.save();
  console.log("New User Signed Up: ", newUser);
  res.json({
    success: true,
    message: "Signup successful",
    user: { name, email, role }
     
  });

} );

// all users that stored in db
app.get("/users", authMiddleware, async (req, res) => {
  try {
    const users = await User.find();
    res.json({ success: true, users });
    console.log("Fetched Users: ", users);
    
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error: Failed to fetch users data" });
    
  }
});

app.get("/profile/:id", authMiddleware, authorizeRole(["admin"]), async (req, res) => {
  const user = await User.findById(req.params.id)
  .populate('rating'); // populate reviews
   if (!user) {
      return res.status(404).json({ message: "User not found with the given ID and role" });
    }
  res.json({ user });
});

// userEdit get form route:
app.get("/edituser/:id", authMiddleware, authorizeRole(["admin"]), async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json({ user });
});

// userEdit update route:
app.put("/user/:id", authMiddleware, authorizeRole(["admin"]), async (req, res) => {
  const { name, email, role } = req.body;
  const user = await User.findById(req.params.id);
  user.name = name;
  user.email = email;
  user.role = role;
  await user.save();
  res.json({ success: true, message: "User updated successfully", user });
  console.log("User Updated: ", user);
});

// delete user route:
// app.delete("/user/:id", authMiddleware, async (req, res) => {
//   const user = await User.findById(req.params.id);
//   await User.findByIdAndDelete(req.params.id);
//   res.json({ success: true, message: `User deleted successfully : \n Name: ${user.name} \n Email: ${user.email}` });
//   console.log("User Deleted: ", req.params.id);
// })
app.delete("/user/:id", authMiddleware, authorizeRole(["admin"]), async (req, res) => {
  const userToDelete = await User.findById(req.params.id);

  if (!userToDelete) {
    return res.status(404).json({ message: "User not found" });
  }

  // ✅ ROLE / OWNERSHIP CHECK
  if (req.user.role !== "admin" && req.user.id !== req.params.id) {
    return res.status(403).json({ message: "Access denied" });
  }

  await User.findByIdAndDelete(req.params.id);

  res.json({
    success: true,
    message: `User deleted successfully : \n Name: ${userToDelete.name} \n Email: ${userToDelete.email}`,
    deletedUser: {
      name: userToDelete.name,
      email: userToDelete.email
    },
    deletedBy: req.user.name   // 👈 frontend ko bhejo
  }
  );
  console.log("User Deleted: ", req.params.id);
});


// reviews route:
// app.post("/profile/:id/review", authMiddleware, async (req, res) => {
//   const { rating, text } = req.body;
//   const userId = req.params.id;
//   const user = await User.findById(userId);
//   const review = new Review({ rating, comment, user: userId });
//   await review.save();
//   user.rating.push(review._id);
//   await user.save();
//   res.json({ success: true, message: "Review added successfully", review });
//   console.log("Review Added: ", review);
// });
app.post("/profile/:id/review", authMiddleware, async (req, res) => {
  try {
    const { rating, text } = req.body;
    const userId = req.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const review = new Review({
      rating,
      text,
      user: userId
    });

    await review.save();

    user.rating.push(review._id);
    await user.save();

    res.json({
      success: true,
      message: "Review added successfully",
      review
    });

    console.log("Review Added:", review);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});



app.listen(3000, () => {
  console.log("Server running on port 3000");
});
