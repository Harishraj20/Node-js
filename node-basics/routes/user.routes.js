const express = require("express");
const router = express.Router();

const db = require("../models");
const User = require("../models/User")(db.sequelize, db.Sequelize.DataTypes);
const Signup = require("../models/SignUp")(db.sequelize, db.Sequelize.DataTypes);

router.post("/create", async (req, res) => {
  try {
    const { name, age, gender, language } = req.body;

    const user = await User.create({
      name,
      age,
      gender,
      language,
    });

    res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "DB error", error: error.message });
  }
});

router.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  try {
    const signup = await Signup.create({
      username,
      password,
    });
    res.status(201).json({
      message: "Signup successful",
      signup,
    });
  } catch (error) {
    res.status(500).json({ message: "DB error", error: error.message });
  }
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await Signup.findOne({ where: { username, password } });
    if (user) {
      res.status(200).json({ message: "Login successful", user });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    res.status(500).json({ message: "DB error", error: error.message });
  }
});

router.get("/all", async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "DB error", error: err.message });
  }
});

module.exports = router;
