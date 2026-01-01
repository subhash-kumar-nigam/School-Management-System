// routes/news.routes.js
const express = require("express");
const router = express.Router();
const newsController = require("../controllers/news.controller");

router.post("/", newsController.create);
router.get("/", newsController.findAll);
router.get("/:id", newsController.findOne);
router.patch("/:id", newsController.update);
router.delete("/:id", newsController.delete);

module.exports = router;
