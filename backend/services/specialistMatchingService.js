const specialistMap = {
  "Cardiovascular Disease": "Cardiologist",
  Hypertension: "General Physician",
  Diabetes: "Diabetologist",
};

export const matchSpecialist = (diseaseRiskResults) => {
  const highRiskResults = diseaseRiskResults.filter(
    (riskResult) => riskResult.riskTier === "High"
  );

  if (highRiskResults.length === 0) {
    return {
      recommendedSpecialist: null,
      reason:
        "No high-risk disease detected. Preventive lifestyle guidance and routine monitoring are recommended.",
    };
  }

  const highestRiskPercentage = Math.max(
    ...highRiskResults.map((riskResult) => riskResult.riskPercentage)
  );

  const highestRiskResults = highRiskResults.filter(
    (riskResult) => riskResult.riskPercentage === highestRiskPercentage
  );

  if (highestRiskResults.length > 1) {
    return {
      recommendedSpecialist: "General Physician",
      reason:
        "Multiple high-risk diseases have equal risk percentages, so a General Physician should review the patient first.",
    };
  }

  const highestRiskDisease = highestRiskResults[0];

  return {
    recommendedSpecialist:
      specialistMap[highestRiskDisease.diseaseName] || "General Physician",
    reason: `${highestRiskDisease.diseaseName} has the highest high-risk score at ${highestRiskDisease.riskPercentage}%.`,
  };
};
