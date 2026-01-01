const express = require("express");
const router = express.Router();
const boardMessageController = require("../controllers/boardMessage.controller");

// Create BoardMessage
router.post("/", boardMessageController.create);

// Get All BoardMessages
router.get("/", boardMessageController.findAll);

// Get Single BoardMessage
router.get("/:id", boardMessageController.findOne);

// Update BoardMessage
router.patch("/:id", boardMessageController.update);

// Delete BoardMessage
router.delete("/:id", boardMessageController.delete);

module.exports = router;
