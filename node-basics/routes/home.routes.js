const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Welcome to the Home Page!");
});
router.get("/about", (req, res) => {
  res.send("About Us Page");
});

router.get("/contact", (req, res) => {
  res.send("Contact Us Page");
});

router.get("/dashboard", (req, res) => {
  res.send("Dashboard Page");
});
module.exports = router;
