const express = require("express");
const router = express.Router();
const controller = require("../controllers/elementController");

router.get("/", controller.getAllElements);
router.get("/:name/characters", controller.getCharactersByElement);

module.exports = router;
