const express = require("express");
const router = express.Router();
const eventController = require("../controllers/event.controller");

// Create Event
router.post("/", eventController.create);

// Get All Events
router.get("/", eventController.findAll);

// Get Single Event
router.get("/:id", eventController.findOne);

// Update Event
router.patch("/:id", eventController.update);

// Delete Event
router.delete("/:id", eventController.delete);

module.exports = router;
