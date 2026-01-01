const express = require("express");
const router = express.Router();
const accountController = require("../controllers/account.controller");

// SIGNUP ROUTE
router.post("/signup", accountController.signup);

// SIGNIN ROUTE
router.post("/signin", accountController.signin);

module.exports = router;
