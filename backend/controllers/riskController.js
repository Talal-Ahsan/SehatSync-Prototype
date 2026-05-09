import { calculateDiseaseRisks } from "../services/riskEngine.js";
import { matchSpecialist } from "../services/specialistMatchingService.js";
import { calculateTriage } from "../services/triageService.js";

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
