const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.post("/characters", verifyToken, isAdmin, adminController.createCharacter);
router.put("/characters/:id", verifyToken, isAdmin, adminController.updateCharacter);
router.delete("/characters/:id", verifyToken, isAdmin, adminController.deleteCharacter);

module.exports = router;
