const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const jobApplicationSchema = new Schema(
  {
    job: { type: Schema.Types.ObjectId, ref: "job", required: true, index: true },
    jobTitle: { type: String, required: true, trim: true, maxlength: 120 },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    coverLetter: { type: String, required: true, trim: true, maxlength: 4000 },
    status: {
      type: String,
      enum: ["NEW", "REVIEWED", "SHORTLISTED", "CLOSED"],
      default: "NEW",
    },
  },
  { timestamps: true }
);

jobApplicationSchema.index({ createdAt: -1 });
jobApplicationSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model("jobApplication", jobApplicationSchema);
