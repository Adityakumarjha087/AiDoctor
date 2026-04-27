import mongoose from 'mongoose';

const ReportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  fileType: {
    type: String,
    required: true,
  },
  fileData: {
    type: Buffer, // Storing file as buffer in DB
    required: true,
  },
  analysis: {
    summary: String,
    insights: [String],
    recommendations: [String],
    possibleIssues: [String],
    rawAiResponse: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Report || mongoose.model('Report', ReportSchema);
