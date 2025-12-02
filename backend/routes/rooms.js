const express = require("express");
const router = express.Router();
const controller = require("../controllers/roomsController");

router.get("/", controller.getRooms);
router.post("/", controller.createRoom);

module.exports = router;
