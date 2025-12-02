const express = require("express");
const router = express.Router();
const controller = require("../controllers/alertsController");

router.get("/:id", controller.getAlertConfig);
router.post("/", controller.saveAlertConfig);

module.exports = router;
