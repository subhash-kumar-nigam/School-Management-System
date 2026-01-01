const express = require("express");
const router = express.Router();
const managementController = require("../controllers/management.controller");

// Create Member
router.post("/", managementController.create);

// Get All Members
router.get("/", managementController.findAll);

// Get Single Member
router.get("/:id", managementController.findOne);

// Update Member
router.patch("/:id", managementController.update);

// Delete Member
router.delete("/:id", managementController.delete);

module.exports = router;
