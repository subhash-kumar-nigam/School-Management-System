const express = require("express");
const router = express.Router();
const feeController = require("../controllers/feeManagement.controller");

// Create Fee
router.post("/", feeController.create);

// Get All Fees
router.get("/", feeController.findAll);

// Get Single Fee
router.get("/:id", feeController.findOne);

// Update Fee
router.patch("/:id", feeController.update);

// Delete Fee
router.delete("/:id", feeController.delete);

module.exports = router;
