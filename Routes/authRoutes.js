const express = require("express");

const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");


// REGISTER
router.post("/register", async (req, res) => {

  const { name, email, password } = req.body;

  // Check existing user
  const existingUser = await User.findOne({ email });

  if(existingUser) {
    return res.json({
      message: "User already exists"
    });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const newUser = new User({
    name,
    email,
    password: hashedPassword
  });

  await newUser.save();

  res.json({
    message: "Registration Successful"
  });
});


// LOGIN
router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  // Find user
  const user = await User.findOne({ email });

  if(!user) {
    return res.json({
      message: "User not found"
    });
  }

  // Compare password
  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if(!isMatch) {
    return res.json({
      message: "Invalid Password"
    });
  }

  // Generate token
  const token = jwt.sign(
    { id: user._id },
    "secretkey"
  );

  res.json({
    message: "Login Successful",
    token
  });
});

module.exports = router;