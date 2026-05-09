import mongoose from "mongoose";

const triageResultSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  riskReportId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "RiskReport",
  },
  symptomCategory: {
    type: String,
  },
  recommendedSpecialist: {
    type: String,
  },
  priorityScore: {
    type: Number,
  },
  priorityLevel: {
    type: String,
    enum: ["Low", "Medium", "High"],
  },
});

const TriageResult = mongoose.model("TriageResult", triageResultSchema);

export default TriageResult;
