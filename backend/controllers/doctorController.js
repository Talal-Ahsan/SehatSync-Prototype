import Doctor from "../models/Doctor.js";

export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate("userId", "fullName email")
      .sort({ specialization: 1 });

    return res.status(200).json({
      doctors,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch doctors",
      error: error.message,
    });
  }
};

export const getDoctorsBySpecialization = async (req, res) => {
  try {
    const { specialization } = req.params;

    const doctors = await Doctor.find({
      specialization,
      availabilityStatus: "Available",
    }).populate("userId", "fullName email");

    return res.status(200).json({
      doctors,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch doctors by specialization",
      error: error.message,
    });
  }
};
