import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    specialization: {
      type: String,
      required: true,
    },
    licenseStatus: {
      type: String,
      default: "Verified",
    },
    availabilityStatus: {
      type: String,
      default: "Available",
    },
    consultationSchedule: {
      type: Array,
    },
  },
  {
    timestamps: true,
  }
);

const Doctor = mongoose.model("Doctor", doctorSchema);

export default Doctor;
