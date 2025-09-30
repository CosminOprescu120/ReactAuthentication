const jwt = require("jsonwebtoken");
const db = require("../db");

const authenticateToken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }
  jwt.verify(token, process.env.JWT_SECRET, (err, decodedUser) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }
    req.user = decodedUser;
    next();
  });
};

const authenticateRole = async (req, res, next) => {
  try {
    const userResult = await db.query(
      `SELECT id, username, role FROM users WHERE id = $1`,
      [req.user.id]
    );
    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    const user = userResult.rows[0];
    if (user.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }
    next();
  } catch (error) {
    console.error("Database role check error:", error);
  }
};
module.exports = { authenticateToken, authenticateRole };
