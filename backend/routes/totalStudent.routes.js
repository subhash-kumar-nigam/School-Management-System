const express = require("express");
const router = express.Router();
const totalStudentController = require("../controllers/totalStudent.controller");

router.post("/", totalStudentController.create); // Add student
router.get("/", totalStudentController.findAll); // Get all students
router.get("/:id", totalStudentController.findOne); // Get single student
router.put("/:id", totalStudentController.update); // Update student
router.delete("/:id", totalStudentController.delete); // Delete student

module.exports = router;
