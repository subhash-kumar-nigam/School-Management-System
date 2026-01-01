const express = require("express");
const router = express.Router();
const examController = require("../controllers/exam.controller");

router.post("/", examController.create);
router.get("/", examController.findAll);
router.get("/:id", examController.findOne);
router.patch("/:id", examController.update);
router.delete("/:id", examController.delete);

module.exports = router;
