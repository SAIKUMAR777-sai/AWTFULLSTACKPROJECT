import jwt from "jsonwebtoken";

const JWT_SECRET = "your_secret_key_123"; 

export const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ error: "Access denied. Please login." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId; // This passes the User ID to the next function
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid or expired token." });
  }
};