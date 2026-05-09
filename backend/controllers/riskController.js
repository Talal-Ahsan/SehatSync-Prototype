import { calculateDiseaseRisks } from "../services/riskEngine.js";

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
