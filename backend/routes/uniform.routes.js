const express = require("express");
const router = express.Router();
const uniformController = require("../controllers/uniform.controller");

// ====================================================
// UNIFORM ROUTES
// ====================================================

// Create Uniform
router.post("/", uniformController.create);

// Get All Uniforms
router.get("/", uniformController.findAll);

// Get Single Uniform
router.get("/:id", uniformController.findOne);

// Update Uniform
router.patch("/:id", uniformController.update);

// Delete Uniform
router.delete("/:id", uniformController.delete);

module.exports = router;
