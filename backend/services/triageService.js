const symptomCategories = [
  {
    category: "Cardiovascular Symptoms",
    keywords: ["chest pain", "dizziness", "shortness of breath"],
  },
  {
    category: "Hypertension Symptoms",
    keywords: ["headache", "high blood pressure", "dizziness"],
  },
  {
    category: "Diabetes Symptoms",
    keywords: ["thirst", "frequent urination", "fatigue", "sugar"],
  },
];

const getSymptomCategory = (symptomText) => {
  const normalizedSymptomText = symptomText.toLowerCase();

  const matchedCategory = symptomCategories.find(({ keywords }) =>
    keywords.some((keyword) => normalizedSymptomText.includes(keyword))
  );

  return matchedCategory ? matchedCategory.category : "General Symptoms";
};

const getPriorityScore = (diseaseRiskResults) => {
  const hasHighRisk = diseaseRiskResults.some(
    (riskResult) => riskResult.riskTier === "High"
  );

  if (hasHighRisk) {
    return 90;
  }

  const hasMediumRisk = diseaseRiskResults.some(
    (riskResult) => riskResult.riskTier === "Medium"
  );

  if (hasMediumRisk) {
    return 60;
  }

  return 30;
};

const getPriorityLevel = (priorityScore) => {
  if (priorityScore >= 70) {
    return "High";
  }

  if (priorityScore >= 40) {
    return "Medium";
  }

  return "Low";
};

export const calculateTriage = (symptomText, diseaseRiskResults) => {
  const priorityScore = getPriorityScore(diseaseRiskResults);

  return {
    symptomCategory: getSymptomCategory(symptomText),
    priorityScore,
    priorityLevel: getPriorityLevel(priorityScore),
  };
};
