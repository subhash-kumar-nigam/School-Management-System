const express = require("express");
const router = express.Router();
const timetableController = require("../controllers/timetable.controller");

// Create TimeTable
router.post("/", timetableController.create);

// Get All TimeTables
router.get("/", timetableController.findAll);

// Get Single TimeTable
router.get("/:id", timetableController.findOne);

// Update TimeTable
router.patch("/:id", timetableController.update);

// Delete TimeTable
router.delete("/:id", timetableController.delete);

module.exports = router;
