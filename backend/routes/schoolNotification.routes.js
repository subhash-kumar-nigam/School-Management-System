const express = require("express");
const router = express.Router();
const controller = require("../controllers/schoolNotification.controller");

router.post("/", controller.create);
router.get("/", controller.findAll);
router.get("/:id", controller.findOne);
router.patch("/:id", controller.update);
router.delete("/:id", controller.delete);

module.exports = router;
