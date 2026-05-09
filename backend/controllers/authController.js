import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Patient from "../models/Patient.js";
import User from "../models/User.js";

const allowedRoles = ["patient", "doctor", "admin", "analyst"];

const createToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

const removePasswordHash = (user) => {
  const userObject = user.toObject();
  delete userObject.passwordHash;
  return userObject;
};

export const register = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phoneNumber,
      password,
      role,
      age,
      gender,
      location,
      languagePreference,
    } = req.body;

    if (!fullName || !email || !password || !role) {
      return res.status(400).json({
        message: "fullName, email, password, and role are required",
      });
    }

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        message: "Invalid role selected",
      });
    }

    if (role === "patient" && (age === undefined || !gender)) {
      return res.status(400).json({
        message: "age and gender are required for patient registration",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedPhoneNumber = phoneNumber?.trim() || undefined;
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "Email is already registered",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email: normalizedEmail,
      phoneNumber: normalizedPhoneNumber,
      passwordHash,
      role,
      languagePreference,
    });

    if (role === "patient") {
      await Patient.create({
        userId: user._id,
        age,
        gender,
        location,
        contactDetails: {
          email: normalizedEmail,
          phoneNumber: normalizedPhoneNumber,
        },
        medicalHistory: [],
      });
    }

    return res.status(201).json({
      message: "User registered successfully",
      role: user.role,
      user: removePasswordHash(user),
    });
  } catch (error) {
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0];

      return res.status(409).json({
        message:
          duplicateField === "phoneNumber"
            ? "Phone number is already registered"
            : "Email is already registered",
      });
    }

    return res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "email and password are required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = createToken(user._id);

    return res.status(200).json({
      message: "Login successful",
      token,
      user: removePasswordHash(user),
    });
  } catch (error) {
    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};

export const getMe = async (req, res) => {
  return res.status(200).json({
    user: req.user,
  });
};
