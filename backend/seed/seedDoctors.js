import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Doctor from "../models/Doctor.js";
import User from "../models/User.js";

dotenv.config();

const doctors = [
  {
    fullName: "Dr. Ahmed Khan",
    email: "cardio@sehatsync.com",
    password: "123456",
    role: "doctor",
    specialization: "Cardiologist",
    availabilityStatus: "Available",
    consultationSchedule: ["10:00 AM", "12:00 PM", "03:00 PM"],
  },
  {
    fullName: "Dr. Sara Malik",
    email: "physician@sehatsync.com",
    password: "123456",
    role: "doctor",
    specialization: "General Physician",
    availabilityStatus: "Available",
    consultationSchedule: ["09:30 AM", "01:00 PM", "04:00 PM"],
  },
  {
    fullName: "Dr. Usman Raza",
    email: "diabetes@sehatsync.com",
    password: "123456",
    role: "doctor",
    specialization: "Diabetologist",
    availabilityStatus: "Available",
    consultationSchedule: ["11:00 AM", "02:00 PM", "05:00 PM"],
  },
];

const seedDoctors = async () => {
  try {
    await connectDB();

    for (const doctorData of doctors) {
      const normalizedEmail = doctorData.email.toLowerCase().trim();
      let user = await User.findOne({ email: normalizedEmail });

      if (!user) {
        const passwordHash = await bcrypt.hash(doctorData.password, 10);

        user = await User.create({
          fullName: doctorData.fullName,
          email: normalizedEmail,
          passwordHash,
          role: doctorData.role,
        });
      }

      const existingDoctor = await Doctor.findOne({ userId: user._id });

      if (!existingDoctor) {
        await Doctor.create({
          userId: user._id,
          specialization: doctorData.specialization,
          availabilityStatus: doctorData.availabilityStatus,
          consultationSchedule: doctorData.consultationSchedule,
        });
      }
    }

    console.log("Sample doctors seeded successfully");
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Doctor seeding failed");
    console.error(error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDoctors();
