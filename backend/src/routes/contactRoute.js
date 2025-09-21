const express = require("express");
const router = express.Router();
const {sendContact } = require("../controller/contactController");

router.post("/", sendContact);

module.exports = router;
