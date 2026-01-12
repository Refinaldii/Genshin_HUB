const express = require("express");
const router = express.Router();
const controller = require("../controllers/weaponController");

router.get("/", controller.getAllWeapons);
router.get("/:name", controller.getWeaponByName);

module.exports = router;
