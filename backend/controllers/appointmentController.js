import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";

const getTomorrowDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow;
};

export const bookAppointment = async (req, res) => {
  try {
    const { recommendedSpecialist } = req.body;

    if (!recommendedSpecialist) {
      return res.status(400).json({
        message: "recommendedSpecialist is required",
      });
    }

    const patient = await Patient.findOne({ userId: req.user._id });

    if (!patient) {
      return res.status(404).json({
        message: "Patient profile not found for this user",
      });
    }

    const doctor = await Doctor.findOne({
      specialization: recommendedSpecialist,
      availabilityStatus: "Available",
    }).populate("userId", "fullName email");

    if (!doctor) {
      return res.status(404).json({
        message: "No available doctor found for the recommended specialist",
      });
    }

    const appointmentTime = doctor.consultationSchedule?.[0];

    if (!appointmentTime) {
      return res.status(400).json({
        message: "No consultation slot available for this doctor",
      });
    }

    const appointment = await Appointment.create({
      patientId: patient._id,
      doctorId: doctor._id,
      appointmentDate: getTomorrowDate(),
      appointmentTime,
      appointmentStatus: "Scheduled",
    });

    return res.status(201).json({
      message: "Appointment scheduled successfully",
      appointment,
      doctor: {
        fullName: doctor.userId.fullName,
        email: doctor.userId.email,
        specialization: doctor.specialization,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Appointment booking failed",
      error: error.message,
    });
  }
};

export const getMyAppointments = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });

    if (!patient) {
      return res.status(404).json({
        message: "Patient profile not found for this user",
      });
    }

    const appointments = await Appointment.find({ patientId: patient._id })
      .populate({
        path: "doctorId",
        select: "specialization availabilityStatus consultationSchedule userId",
        populate: {
          path: "userId",
          select: "fullName email",
        },
      })
      .sort({ appointmentDate: 1, appointmentTime: 1 });

    return res.status(200).json({
      appointments,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch appointments",
      error: error.message,
    });
  }
};
