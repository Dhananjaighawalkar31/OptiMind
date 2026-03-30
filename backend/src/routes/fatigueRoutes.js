const express = require("express");
const router = express.Router();
const fatigueController = require("../controllers/fatigueController");

router.get("/", fatigueController.getFatigue);
router.get("/history", fatigueController.getFatigueHistory);

module.exports = router;
