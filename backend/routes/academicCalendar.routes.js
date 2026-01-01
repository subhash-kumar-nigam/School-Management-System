const express = require("express");
const router = express.Router();
const academicCalendarController = require("../controllers/academicCalendar.controller");

// Public Routes
router.post("/", academicCalendarController.create);
router.get("/", academicCalendarController.findAll);
router.get("/:id", academicCalendarController.findOne);
router.patch("/:id", academicCalendarController.update);
router.delete("/:id", academicCalendarController.delete);

module.exports = router;
