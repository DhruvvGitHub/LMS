import mongoose, { Mongoose } from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  subTitle: {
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
  instructorName: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  difficultyLevel: {
    type: String,
    enum: ["beginner", "intermediate", "advanced"],
  },
  thubnail: {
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