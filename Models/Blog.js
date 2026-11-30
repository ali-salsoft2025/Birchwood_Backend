const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const blogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 180, unique: true },
    excerpt: { type: String, default: "", trim: true, maxlength: 400 },
    label: { type: String, default: "Guide", trim: true, maxlength: 40 },
    image: { type: String, default: "", trim: true, maxlength: 200 },
    paragraphs: {
      type: [{ type: String, trim: true, maxlength: 4000 }],
      default: [],
      validate: {
        validator(value) {
          return Array.isArray(value) && value.length <= 40;
        },
        message: "Too many paragraphs",
      },
    },
    status: {
      type: String,
      enum: ["PUBLISHED", "DRAFT"],
      default: "PUBLISHED",
    },
  },
  { timestamps: true }
);

blogSchema.index({ status: 1, createdAt: -1 });
blogSchema.index({ slug: 1 }, { unique: true });

module.exports = mongoose.model("blog", blogSchema);
