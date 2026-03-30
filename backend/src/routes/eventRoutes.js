const express = require("express");
const router = express.Router();
const eventController = require("../controllers/eventController");

router.post("/", eventController.logEvent);
router.get("/", eventController.listEvents);

module.exports = router;
