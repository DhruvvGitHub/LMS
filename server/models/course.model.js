import mongoose, { Mongoose } from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
  },
  description: {
    type: String,
  },
  category: {
    type: String,
    required: true,
  },
  originalPrice: {
    type: Number,
  },
  sellingPrice: {
    type: Number,
  },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  difficultyLevel: {
    type: String,
    enum: ["beginner", "intermediate", "professional"],
  },
  courseThumbnail: {
    type: String,
  },
  enrolledStudents: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  lectures: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lecture",
    },
  ],
  isPublished: {
    type: Boolean,
    default: false
  }
},{timestamps: true});

export const Course = mongoose.model("Course", courseSchema)