import { Course } from "../models/course.model.js";

export const createCourse = async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title || !category) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const course = await Course.create({
      title,
      category,
      creator: req.userId,
    });
    return res.status(201).json({
      success: true,
      message: "Course created successfully",
    });
  } catch (error) {
    console.log(error);
  }
};

export const getCreatorCourses = async (req, res) => {
  try {
    const creatorId = req.userId;
    console.log(creatorId);

    const courses = await Course.find({ creator: creatorId });
    if (!courses) {
      return res.status(404).json({
        success: false,
        message: "Courses not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Courses fetched successfully",
      courses,
    });
  } catch (error) {
    console.log(error);
  }
};