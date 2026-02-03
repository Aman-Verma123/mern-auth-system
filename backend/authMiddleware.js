const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  // const token = req.headers.authorization;
  const authHeader = req.headers.authorization; // 👈 Bearer <token>


  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }
  
  
  const token = authHeader.split(" ")[1]; // 👈 REAL MAGIC

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  try {
    const decoded = jwt.verify(token, "your_jwt_secret");
    req.user = decoded; // 👈 yahin magic hai
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authMiddleware;
