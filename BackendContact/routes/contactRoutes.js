const express = require("express");
const { handleContact } = require("../controller/contactController");
const router = express.Router();


router.post("/", handleContact);

module.exports =router;
