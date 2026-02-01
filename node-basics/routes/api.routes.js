const express = require("express");
const router = express.Router();
router.get("/", (req, res) => {
  res.send("Welcome to the API Home Page!");
});
router.get("/status", (req, res) => {
  res.send("API is running smoothly.");
});
module.exports = router;
