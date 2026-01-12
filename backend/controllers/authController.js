const db = require("../config/database");
const jwt = require("jsonwebtoken");

const SECRET = "genshin_secret_key";

exports.register = (req, res) => {
  const { username, password, role } = req.body;


  const userRole = role === "admin" ? "admin" : "user";

  db.run(
    "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
    [username, password, userRole],
    function (err) {
      if (err) return res.status(400).json({ message: err.message });
      res.json({ message: "Register success", role: userRole });
    }
  );
};


exports.login = (req, res) => {
  const { username, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE username = ?",
    [username],
    (err, user) => {
      if (err) return res.status(500).json({ message: err.message });

      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

     
      if (password !== user.password) {
        return res.status(401).json({ message: "Wrong password" });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        token,
        role: user.role
      });
    }
  );
};

