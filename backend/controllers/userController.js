import express from "express";
import validator from "validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

// Route for user login
const loginUser = async (req, res) => {
  try {
    const { email, pwd } = req.body;
    const user = await userModel.findOne({ email }).select("+pwd");
    if (!user) {
      return res.json({
        success: false,
        message: "User not exists! Register yourself",
      });
    }
    const isMatch = await bcrypt.compare(pwd, user.pwd);
    if (isMatch) {
      const token = createToken(user._id);
      return res.json({ success: true, token });
    } else {
      // if pwd is not match (user tyoe wrong pwd)
      return res.json({ success: false, message: "Invalid Credentials" });
    }
  } catch (error) {
    console.log("Login err", error);
    res.json({ success: false, message: error.message });
  }
};

// Route for user register
const registerUser = async (req, res) => {
  try {
    const { username, email, pwd } = req.body;
    // checking user already exists or not
    const exists = await userModel.findOne({ email });
    // if exists
    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }
    // validation for email and password
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Plz enter a valid Email" });
    }
    // Make password validation less strict
    if (pwd.length < 8) {
      return res.json({
        success: false,
        message: "Password must be at least 8 characters long",
      });
    }
    // hashing users password
    const salt = await bcrypt.genSalt(10);
    const hashPwd = await bcrypt.hash(pwd, salt);

    // create new user
    const newUser = new userModel({
      username,
      email,
      pwd: hashPwd,
    });

    const user = await newUser.save(); // as new user gets genrated the _id also genrates which used in tokens

    // providing tokens by which user can login the page
    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (error) {
    console.log("Register err", error);
    res.json({ success: false, message: error.message });
  }
};

const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};

// logout the user
const logoutUser = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

// update user profile
const updateProfile = async (req, res) => {
  const { username, avatar } = req.body; // user can update his name & profile picture

  const user = await userModel.findByIdAndUpdate(
    req.user._id,
    { username, avatar },
    { new: true }
  );

  res.status(200).json({
    success: true,
    user,
  });
};

export { loginUser, registerUser, logoutUser, updateProfile, getMe };
