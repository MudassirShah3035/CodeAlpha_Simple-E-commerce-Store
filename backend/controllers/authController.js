const jwt = require("jsonwebtoken");
const genToken = require("../config/token.js");
const User = require("../models/userModel.js");
const bcrypt = require("bcryptjs");


const signUp = async (req, res) => {
  try {
    const { name, phoneNumber, email, password, role } = req.body;

    if (!name || !phoneNumber || !email || !password || !role) {
      return res.status(400).json({
        message: "Please fill all the fields"
      });
    }

    const existEmail = await User.findOne({ email });

    if (existEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: name.trim(),
      phoneNumber: phoneNumber.trim(),
      email,
      role,
      password: hashedPassword
    });

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 90 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: false
    });

    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
    };

    return res.status(201).json(userResponse);

  } catch (error) {
    console.log("SIGNUP ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};


const logIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User does not exist",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Incorrect password",
      });
    }

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 90 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: false,
    });

    return res.status(200).json(user);

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};


const logOut = async (req, res) => {
  try {

    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
    });

    return res.status(200).json({
      message: "Logout successfully",
    });

  } catch (error) {
    return res.status(500).json({
      message: "Logout error",
    });
  }
};


const currentUser = async (req, res) => {
  try {

    const token = req.cookies.token;

    console.log("TOKEN:", token);

    if (!token) {
      return res.status(401).json({
        message: "Not authenticated",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("DECODED:", decoded);

    const user = await User.findById(
      decoded.userId
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(user);

  } catch (error) {

    console.log("CURRENT USER ERROR:", error.message);

    return res.status(401).json({
      message: error.message,
    });
  }
};


module.exports = {
  signUp,
  logIn,
  logOut,
  currentUser,
};