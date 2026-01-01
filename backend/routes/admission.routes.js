const express = require("express");
const router = express.Router();
const admissionController = require("../controllers/admission.controller");

// Create Admission
router.post("/", admissionController.create);

// Get All Admissions
router.get("/", admissionController.findAll);

// Get Single Admission
router.get("/:id", admissionController.findOne);

// Delete Admission
router.delete("/:id", admissionController.delete);

module.exports = router;
