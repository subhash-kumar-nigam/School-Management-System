const express = require("express");
const router = express.Router();
const studentController = require("../controllers/students.controller");

router.post("/", studentController.create);
router.get("/", studentController.findAll);
router.get("/:id", studentController.findOne);
router.patch("/:id", studentController.update);
router.delete("/:id", studentController.delete);

module.exports = router;
