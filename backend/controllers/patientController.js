import HealthRecord from "../models/HealthRecord.js";
import Patient from "../models/Patient.js";
import SymptomEntry from "../models/SymptomEntry.js";

export const submitHealthInput = async (req, res) => {
  try {
    if (req.user.role !== "patient") {
      return res.status(403).json({
        message: "Only patients can submit health input",
      });
    }

    const {
      symptomText,
      inputLanguage,
      bloodPressure,
      glucoseLevel,
      cholesterolLevel,
      bmi,
      lifestyleFactors,
    } = req.body;

    if (
      !symptomText ||
      !bloodPressure ||
      glucoseLevel === undefined ||
      cholesterolLevel === undefined ||
      bmi === undefined
    ) {
      return res.status(400).json({
        message:
          "symptomText, bloodPressure, glucoseLevel, cholesterolLevel, and bmi are required",
      });
    }

    const patient = await Patient.findOne({ userId: req.user._id });

    if (!patient) {
      return res.status(404).json({
        message: "Patient profile not found for this user",
      });
    }

    const symptomEntry = await SymptomEntry.create({
      patientId: patient._id,
      symptomText,
      inputLanguage,
    });

    const healthRecord = await HealthRecord.create({
      patientId: patient._id,
      bloodPressure,
      glucoseLevel,
      cholesterolLevel,
      bmi,
      lifestyleFactors,
    });

    return res.status(201).json({
      message: "Health input submitted successfully",
      symptomEntry,
      healthRecord,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to submit health input",
      error: error.message,
    });
  }
};
