import DiseaseRiskResult from "../models/DiseaseRiskResult.js";
import HealthRecord from "../models/HealthRecord.js";
import Patient from "../models/Patient.js";
import RiskReport from "../models/RiskReport.js";
import SymptomEntry from "../models/SymptomEntry.js";
import TriageResult from "../models/TriageResult.js";
import { calculateDiseaseRisks } from "../services/riskEngine.js";
import { matchSpecialist } from "../services/specialistMatchingService.js";
import { calculateTriage } from "../services/triageService.js";

const getRiskReportSummary = (triageResult, specialistMatch) => {
  if (specialistMatch.recommendedSpecialist) {
    return `${triageResult.priorityLevel} priority case. Recommended specialist: ${specialistMatch.recommendedSpecialist}.`;
  }

  return `${triageResult.priorityLevel} priority case. ${specialistMatch.reason}`;
};

const validateHealthInput = (body) => {
  const {
    symptomText,
    bloodPressure,
    glucoseLevel,
    cholesterolLevel,
    bmi,
  } = body;

  if (
    !symptomText ||
    !bloodPressure ||
    glucoseLevel === undefined ||
    cholesterolLevel === undefined ||
    bmi === undefined
  ) {
    return "symptomText, bloodPressure, glucoseLevel, cholesterolLevel, and bmi are required";
  }

  return null;
};

export const assessRisk = async (req, res) => {
  try {
    const validationError = validateHealthInput(req.body);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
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

    const calculatedDiseaseRisks = calculateDiseaseRisks({
      age: patient.age,
      gender: patient.gender,
      bloodPressure,
      glucoseLevel,
      cholesterolLevel,
      bmi,
      lifestyleFactors,
    });

    const triage = calculateTriage(symptomText, calculatedDiseaseRisks);
    const specialistMatch = matchSpecialist(calculatedDiseaseRisks);

    const riskReport = await RiskReport.create({
      patientId: patient._id,
      overallPriority: triage.priorityLevel,
      explanationSummary: getRiskReportSummary(triage, specialistMatch),
    });

    const diseaseRiskResults = await DiseaseRiskResult.insertMany(
      calculatedDiseaseRisks.map((riskResult) => ({
        riskReportId: riskReport._id,
        diseaseName: riskResult.diseaseName,
        riskPercentage: riskResult.riskPercentage,
        riskTier: riskResult.riskTier,
        mainRiskFactors: riskResult.mainRiskFactors,
      }))
    );

    const triageResult = await TriageResult.create({
      patientId: patient._id,
      riskReportId: riskReport._id,
      symptomCategory: triage.symptomCategory,
      recommendedSpecialist: specialistMatch.recommendedSpecialist,
      priorityScore: triage.priorityScore,
      priorityLevel: triage.priorityLevel,
    });

    return res.status(201).json({
      message: "Risk assessment completed",
      symptomEntry,
      healthRecord,
      riskReport,
      diseaseRiskResults,
      triageResult,
      recommendedSpecialist: specialistMatch.recommendedSpecialist || "",
      preventiveRecommendation: specialistMatch.recommendedSpecialist
        ? ""
        : specialistMatch.reason,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Risk assessment failed",
      error: error.message,
    });
  }
};

export const getMyLatestRiskReport = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });

    if (!patient) {
      return res.status(404).json({
        message: "Patient profile not found for this user",
      });
    }

    const riskReport = await RiskReport.findOne({ patientId: patient._id }).sort(
      {
        reportDate: -1,
      }
    );

    if (!riskReport) {
      return res.status(404).json({
        message: "No risk report found for this patient",
      });
    }

    const diseaseRiskResults = await DiseaseRiskResult.find({
      riskReportId: riskReport._id,
    });

    const triageResult = await TriageResult.findOne({
      riskReportId: riskReport._id,
    });

    return res.status(200).json({
      riskReport,
      diseaseRiskResults,
      triageResult,
      recommendedSpecialist: triageResult?.recommendedSpecialist || "",
      preventiveRecommendation: triageResult?.recommendedSpecialist
        ? ""
        : "No high-risk disease detected. Preventive lifestyle guidance and routine monitoring are recommended.",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch latest risk report",
      error: error.message,
    });
  }
};

export const testRiskEngine = (req, res) => {
  const {
    age,
    gender,
    bloodPressure,
    glucoseLevel,
    cholesterolLevel,
    bmi,
    lifestyleFactors,
  } = req.body;

  if (
    age === undefined ||
    !gender ||
    !bloodPressure ||
    glucoseLevel === undefined ||
    cholesterolLevel === undefined ||
    bmi === undefined
  ) {
    return res.status(400).json({
      message:
        "age, gender, bloodPressure, glucoseLevel, cholesterolLevel, and bmi are required",
    });
  }

  const risks = calculateDiseaseRisks({
    age,
    gender,
    bloodPressure,
    glucoseLevel,
    cholesterolLevel,
    bmi,
    lifestyleFactors,
  });

  return res.status(200).json({
    risks,
  });
};

export const testTriage = (req, res) => {
  const { symptomText, diseaseRiskResults } = req.body;

  if (!symptomText || !Array.isArray(diseaseRiskResults)) {
    return res.status(400).json({
      message: "symptomText and diseaseRiskResults array are required",
    });
  }

  const triageResult = calculateTriage(symptomText, diseaseRiskResults);
  const specialistMatch = matchSpecialist(diseaseRiskResults);

  return res.status(200).json({
    symptomCategory: triageResult.symptomCategory,
    recommendedSpecialist: specialistMatch.recommendedSpecialist,
    priorityScore: triageResult.priorityScore,
    priorityLevel: triageResult.priorityLevel,
    reason: specialistMatch.reason,
  });
};
