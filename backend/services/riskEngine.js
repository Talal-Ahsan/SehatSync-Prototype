const getRiskTier = (riskPercentage) => {
  if (riskPercentage >= 70) {
    return "High";
  }

  if (riskPercentage >= 40) {
    return "Medium";
  }

  return "Low";
};

const capRisk = (riskPercentage) => {
  return Math.min(Math.max(riskPercentage, 0), 100);
};

const parseBloodPressure = (bloodPressure) => {
  if (!bloodPressure || typeof bloodPressure !== "string") {
    return {
      systolic: 0,
      diastolic: 0,
    };
  }

  const [systolic, diastolic] = bloodPressure.split("/");

  return {
    systolic: Number(systolic) || 0,
    diastolic: Number(diastolic) || 0,
  };
};

const buildRiskObject = (diseaseName, riskPercentage, mainRiskFactors) => {
  const cappedRisk = capRisk(riskPercentage);

  return {
    diseaseName,
    riskPercentage: cappedRisk,
    riskTier: getRiskTier(cappedRisk),
    mainRiskFactors,
  };
};

// Prototype placeholder: this simple rule-based engine will later be replaced
// or enhanced with a real ML/PyTorch model integration.
export const calculateDiseaseRisks = (input) => {
  const {
    age,
    gender,
    bloodPressure,
    glucoseLevel,
    cholesterolLevel,
    bmi,
    lifestyleFactors = {},
  } = input;

  const { systolic, diastolic } = parseBloodPressure(bloodPressure);

  let cardiovascularRisk = 10;
  let hypertensionRisk = 10;
  let diabetesRisk = 10;

  const cardiovascularFactors = [];
  const hypertensionFactors = [];
  const diabetesFactors = [];

  if (systolic >= 140 || diastolic >= 90) {
    hypertensionRisk += 50;
    hypertensionFactors.push("High blood pressure");
  } else if (systolic >= 130 || diastolic >= 80) {
    hypertensionRisk += 30;
    hypertensionFactors.push("Elevated blood pressure");
  }

  if (glucoseLevel >= 160) {
    diabetesRisk += 40;
    diabetesFactors.push("High glucose level");
  } else if (glucoseLevel >= 126) {
    diabetesRisk += 25;
    diabetesFactors.push("Elevated glucose level");
  }

  if (cholesterolLevel >= 240) {
    cardiovascularRisk += 45;
    cardiovascularFactors.push("High cholesterol level");
  } else if (cholesterolLevel >= 200) {
    cardiovascularRisk += 30;
    cardiovascularFactors.push("Elevated cholesterol level");
  }

  if (bmi >= 30) {
    cardiovascularRisk += 10;
    hypertensionRisk += 10;
    diabetesRisk += 10;
    cardiovascularFactors.push("High BMI");
    hypertensionFactors.push("High BMI");
    diabetesFactors.push("High BMI");
  } else if (bmi >= 25) {
    cardiovascularRisk += 5;
    hypertensionRisk += 5;
    diabetesRisk += 5;
    cardiovascularFactors.push("Elevated BMI");
    hypertensionFactors.push("Elevated BMI");
    diabetesFactors.push("Elevated BMI");
  }

  if (lifestyleFactors.smoking === true) {
    cardiovascularRisk += 20;
    cardiovascularFactors.push("Smoking");
  }

  if (lifestyleFactors.exerciseLevel === "Low") {
    cardiovascularRisk += 10;
    diabetesRisk += 10;
    cardiovascularFactors.push("Low exercise level");
    diabetesFactors.push("Low exercise level");
  }

  if (age > 45) {
    cardiovascularRisk += 15;
    hypertensionRisk += 15;
    diabetesRisk += 15;
    cardiovascularFactors.push("Age above 45");
    hypertensionFactors.push("Age above 45");
    diabetesFactors.push("Age above 45");
  }

  return [
    buildRiskObject(
      "Cardiovascular Disease",
      cardiovascularRisk,
      cardiovascularFactors
    ),
    buildRiskObject("Hypertension", hypertensionRisk, hypertensionFactors),
    buildRiskObject("Diabetes", diabetesRisk, diabetesFactors),
  ];
};
