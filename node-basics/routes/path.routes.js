const express = require("express");
const router = express.Router();

router.get("/:id", (req, res) => {
  const pathId = req.params.id;
  res.send(`You have reached the path with ID: ${pathId}`);
});

router.post("/", (req, res) => {
  const payload = req.body;
  console.log("Received payload:", payload);
  res.send("POST request to the path route");
});

module.exports = router;
