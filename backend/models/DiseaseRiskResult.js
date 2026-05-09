import mongoose from "mongoose";

const diseaseRiskResultSchema = new mongoose.Schema({
  riskReportId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "RiskReport",
    required: true,
  },
  diseaseName: {
    type: String,
    enum: ["Cardiovascular Disease", "Hypertension", "Diabetes"],
    required: true,
  },
  riskPercentage: {
    type: Number,
    required: true,
  },
  riskTier: {
    type: String,
    enum: ["Low", "Medium", "High"],
    required: true,
  },
  mainRiskFactors: {
    type: Array,
  },
});

const DiseaseRiskResult = mongoose.model(
  "DiseaseRiskResult",
  diseaseRiskResultSchema
);

export default DiseaseRiskResult;
