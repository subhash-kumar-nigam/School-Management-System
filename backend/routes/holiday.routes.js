const express = require("express");
const router = express.Router();
const holidayController = require("../controllers/holiday.controller");

// Create Holiday
router.post("/", holidayController.create);

// Get All Holidays
router.get("/", holidayController.findAll);

// Get Single Holiday
router.get("/:id", holidayController.findOne);

// Update Holiday
router.patch("/:id", holidayController.update);

// Delete Holiday
router.delete("/:id", holidayController.delete);

module.exports = router;
