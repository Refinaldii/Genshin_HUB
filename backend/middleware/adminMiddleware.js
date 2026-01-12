const jwt = require("jsonwebtoken");
const SECRET = "genshin_secret_key";

module.exports = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ message: "No token" });

  try {
    const decoded = jwt.verify(token, SECRET);
    if (decoded.role !== "admin")
      return res.status(403).json({ message: "Admin only" });

    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};
