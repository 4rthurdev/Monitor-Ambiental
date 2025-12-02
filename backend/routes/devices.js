const express = require("express");
const router = express.Router();
const controller = require("../controllers/devicesController");

router.post("/reading", controller.pushReading);

module.exports = router;
