import Doctor from "../models/Doctor.js";
import DiseaseRiskResult from "../models/DiseaseRiskResult.js";
import RiskReport from "../models/RiskReport.js";
import TriageResult from "../models/TriageResult.js";

export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate("userId", "fullName email")
      .sort({ specialization: 1 });

    return res.status(200).json({
      doctors,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch doctors",
      error: error.message,
    });
  }
};

export const getDoctorsBySpecialization = async (req, res) => {
  try {
    const { specialization } = req.params;

    const doctors = await Doctor.find({
      specialization,
      availabilityStatus: "Available",
    }).populate("userId", "fullName email");

    return res.status(200).json({
      doctors,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch doctors by specialization",
      error: error.message,
    });
  }
};

export const getHighRiskCases = async (req, res) => {
  try {
    const riskReports = await RiskReport.find()
      .populate({
        path: "patientId",
        select: "userId",
        populate: {
          path: "userId",
          select: "fullName",
        },
      })
      .sort({ reportDate: -1 });

    const highRiskCases = [];

    for (const riskReport of riskReports) {
      const diseaseRiskResults = await DiseaseRiskResult.find({
        riskReportId: riskReport._id,
      });

      const highRiskResults = diseaseRiskResults.filter(
        (riskResult) => riskResult.riskTier === "High"
      );

      if (highRiskResults.length === 0) {
        continue;
      }

      const highestRiskResult = highRiskResults.reduce(
        (currentHighest, riskResult) => {
          if (riskResult.riskPercentage > currentHighest.riskPercentage) {
            return riskResult;
          }

          return currentHighest;
        },
        highRiskResults[0]
      );

      const triageResult = await TriageResult.findOne({
        riskReportId: riskReport._id,
      });

      highRiskCases.push({
        patientName: riskReport.patientId?.userId?.fullName || "Unknown Patient",
        riskReportId: riskReport._id,
        highestRiskDisease: highestRiskResult.diseaseName,
        highestRiskPercentage: highestRiskResult.riskPercentage,
        diseaseRiskResults,
        triageResult,
        recommendedSpecialist: triageResult?.recommendedSpecialist || "",
        createdAt: riskReport.createdAt || riskReport.reportDate,
      });
    }

    return res.status(200).json(highRiskCases);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch high-risk cases",
      error: error.message,
    });
  }
};
