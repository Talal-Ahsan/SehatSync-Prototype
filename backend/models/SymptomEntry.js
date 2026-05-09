import mongoose from "mongoose";

const symptomEntrySchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  symptomText: {
    type: String,
    required: true,
  },
  inputLanguage: {
    type: String,
    default: "English",
  },
  entryTime: {
    type: Date,
    default: Date.now,
  },
});

const SymptomEntry = mongoose.model("SymptomEntry", symptomEntrySchema);

export default SymptomEntry;
