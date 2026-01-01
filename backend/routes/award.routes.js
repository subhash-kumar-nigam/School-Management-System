const express = require("express");
const router = express.Router();
const awardController = require("../controllers/award.controller");

// Create Award
router.post("/", awardController.create);

// Get All Awards
router.get("/", awardController.findAll);

// Get Single Award
router.get("/:id", awardController.findOne);

// Update Award
router.patch("/:id", awardController.update);

// Delete Award
router.delete("/:id", awardController.delete);

module.exports = router;
