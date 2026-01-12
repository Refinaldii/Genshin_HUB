const db = require("./config/database");
const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());              
app.use(express.json()); 


const characterRoutes = require("./routes/characterRoutes");
app.use("/api/characters", characterRoutes);

const weaponRoutes = require("./routes/weaponRoutes");
app.use("/api/weapons", weaponRoutes);

const elementRoutes = require("./routes/elementRoutes");
app.use("/api/elements", elementRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const adminRoutes = require("./routes/adminRoutes");

app.use("/api/admin", adminRoutes);


app.get("/api/health", (req, res) => {
  db.get("SELECT 1", (err) => {
    res.json({
      status: "OK",
      server: "running",
      database: err ? "DOWN" : "CONNECTED",
      uptime: process.uptime(),
      timestamp: new Date()
    });
  });
});


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

