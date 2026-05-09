import mongoose from "mongoose";

const riskReportSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  reportDate: {
    type: Date,
    default: Date.now,
  },
  overallPriority: {
    type: String,
    enum: ["Low", "Medium", "High"],
  },
  explanationSummary: {
    type: String,
  },
});

const RiskReport = mongoose.model("RiskReport", riskReportSchema);

export default RiskReport;
