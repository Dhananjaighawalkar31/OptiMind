const express = require("express");
const router = express.Router();
const recommendationController = require("../controllers/recommendationController");

router.get("/", recommendationController.listRecommendations);
router.post("/", recommendationController.getRecommendations);

module.exports = router;
