import { Course } from "../models/course.model.js";
import {
  deleteImagesFromCloudinary,
  uploadMedia,
} from "../utils/cloudinary.js";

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

export const editCourse = async (req, res) => {
  try {
    const {
      title,
      subtitle,
      description,
      category,
      difficultyLevel,
      originalPrice,
      sellingPrice,
    } = req.body;
    const thumbnail = req.file;

    const courseId = req.params.id;
    console.log(courseId);
    let course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    let courseThumbnail;
    if (thumbnail) {
      if (course.courseThumbnail) {
        const publicId = course.courseThumbnail.split("/").pop().split(".")[0];
        await deleteImagesFromCloudinary(publicId);
      }
      courseThumbnail = await uploadMedia(thumbnail.path);
    }

    const updatedData = {
      title,
      subtitle,
      description,
      category,
      difficultyLevel,
      originalPrice,
      sellingPrice,
      courseThumbnail: courseThumbnail?.secure_url,
    };

    course = await Course.findByIdAndUpdate(courseId, updatedData, {
      new: true,
    });
    console.log(course);

    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course: updatedData,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getCourseById = async (req, res) => {
  try {
    const courseId = req.params.id

    const course = await Course.findById(courseId)
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
        success: true,
        message: "Course details fetched",
        course
      });
    
  } catch (error) {
    console.log(error);
  }
};
