const express = require("express");
const router = express.Router();
const controller = require("../controllers/characterController");
const admin = require("../middleware/adminMiddleware");

router.get("/", controller.getAllCharacters);
router.get("/:name", controller.getCharacterByName);

router.post("/", admin, controller.create);
router.put("/:id", admin, controller.update);
router.delete("/:id", admin, controller.remove);


module.exports = router;
