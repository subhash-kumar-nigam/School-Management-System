const express = require("express");
const router = express.Router();
const controller = require("../controllers/academicSection.controller");

router.post("/", controller.create);
router.get("/", controller.findAll);
router.patch("/:id", controller.update);   
router.delete("/:id", controller.delete);

module.exports = router;
