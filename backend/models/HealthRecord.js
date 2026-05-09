import mongoose from "mongoose";

const healthRecordSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  bloodPressure: {
    type: String,
    required: true,
  },
  glucoseLevel: {
    type: Number,
    required: true,
  },
  cholesterolLevel: {
    type: Number,
    required: true,
  },
  bmi: {
    type: Number,
    required: true,
  },
  lifestyleFactors: {
    type: Object,
  },
  recordDate: {
    type: Date,
    default: Date.now,
  },
});

const HealthRecord = mongoose.model("HealthRecord", healthRecordSchema);

export default HealthRecord;
