const express = require("express");
const router = express.Router();
const controller = require("../controllers/alertsController");

router.get("/open", controller.getOpenAlerts);
router.get("/:id/status", controller.getAlertStatus);
router.get("/:id/events", controller.getAlertEvents);
router.get("/:id", controller.getAlertConfig);
router.post("/", controller.saveAlertConfig);

module.exports = router;
