const express = require("express");
const router = express.Router();
const syllabusController = require("../controllers/syllabus.controller");

// Create
router.post("/", syllabusController.create);

// Get All
router.get("/", syllabusController.findAll);

// Get Single
router.get("/:id", syllabusController.findOne);

// Update
router.patch("/:id", syllabusController.update);

// Delete
router.delete("/:id", syllabusController.delete);

module.exports = router;
