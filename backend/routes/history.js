const express = require("express");
const router = express.Router();
const controller = require("../controllers/historyController");

router.get("/:roomId", controller.getHistory);

module.exports = router;
