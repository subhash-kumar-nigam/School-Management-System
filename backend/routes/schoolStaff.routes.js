const express = require("express");
const router = express.Router();
const staffController = require("../controllers/schoolStaff.controller");

router.post("/", staffController.create);
router.get("/", staffController.findAll);
router.get("/:id", staffController.findOne);
router.patch("/:id", staffController.update);
router.delete("/:id", staffController.delete);

module.exports = router;
