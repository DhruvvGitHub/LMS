import { Course } from "../models/course.model.js";
import { Lecture } from "../models/lecture.model.js";
import {
  deleteImagesFromCloudinary,
  deleteVideosFromCloudinary,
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
      category: category.toLowerCase(),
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


export const getPublishedCourse = async(_, res) => {
  try {
    const courses = await Course.find({isPublished: true}).populate({path: "creator", select:"name photoUrl"})
    if(!courses) {
      return res.status(404).json({
        success: false,
        message: "Course not found"
      })
    }

    return res.status(200).json({
        success: true,
        message: "Courses fetched successfully",
        courses
      })
  } catch (error) {
    console.log(error);
  }
}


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
      category: category.toLowerCase(),
      difficultyLevel,
      originalPrice,
      sellingPrice,
      courseThumbnail: courseThumbnail?.secure_url,
    };

    course = await Course.findByIdAndUpdate(courseId, updatedData, {
      new: true,
    });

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
    const courseId = req.params.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Course details fetched",
      course,
    });
  } catch (error) {
    console.log(error);
  }
};

// publish unpublish course logic
export const togglePublishCourse = async (req, res) => {
  try {
    const courseId = req.params.id;
    const { publish } = req.query; // true or false

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // update publish status based on query
    course.isPublished = publish === "true";
    await course.save();

    const statusMessage = course.isPublished ? "published" : "unpublished";
    return res.status(200).json({
      success: true,
      message: `Course is ${statusMessage}`,
    });
  } catch (error) {
    console.log(error);
  }
};


export const searchCourse = async(req, res) => {
  try {
    const queryParams = req.query || {}; // fallback to empty object if undefined
    let {
      query = "",
      categories = [],
      sortByPrice = ""
    } = queryParams;

    // Normalize categories to lowercase
    if (typeof categories === 'string') {
      categories = categories.split(',');
    }
    categories = categories.map(cat => cat.toLowerCase());

    // create search query 
    const searchCriteria = {
      isPublished: true,
      $or : [
        {title: {$regex:query, $options:"i"}},
        {subTitle: {$regex:query, $options:"i"}},
        {category: {$regex:query, $options:"i"}},
      ]
    }

    // if categories selected 
    if(categories.length > 0) {
      searchCriteria.category = {$in: categories}
    }

    // define sorting order 
    const sortOptions = {}
    if(sortByPrice === "low") {
      sortOptions.sellingPrice = 1
    } else if(sortByPrice === "high") {
      sortOptions.sellingPrice = -1
    }

    let courses = await Course.find(searchCriteria).populate({path: "creator", select:"name photoUrl"}).sort(sortOptions)

    res.status(200).json({
      success: true,
      courses: courses || []
    })
  } catch (error) {
    console.log(error);
  }
}

// lecture controllers
export const createLecture = async (req, res) => {
  try {
    const { title } = req.body;
    const courseId = req.params.id;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Lecture title is missing",
      });
    }
    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "courseId is missing",
      });
    }

    const lecture = await Lecture.create({
      title,
    });
    const course = await Course.findById(courseId);
    if (course) {
      course.lectures.push(lecture._id);
      await course.save();
    }

    return res.status(201).json({
      success: true,
      message: "Lecture created successfully",
      lecture,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getCourseLecture = async (req, res) => {
  try {
    const courseId = req.params.id;
    const course = await Course.findById(courseId).populate("lectures");
    if (!course) {
      return res.status(404).json({
        sucess: false,
        message: "Could not find course",
      });
    }

    const lectures = course.lectures;
    return res.status(200).json({
      sucess: true,
      message: "Lecture fetched successfully",
      lectures,
    });
  } catch (error) {
    console.log(error);
  }
};

export const editLecture = async (req, res) => {
  try {
    const { title, isFreeForPreview, videoInfo } = req.body;
    const courseId = req.params.id;
    const lectureId = req.params.lectureId;

    const lecture = await Lecture.findById(lectureId);

    if (!lecture) {
      return res.status(404).json({
        success: false,
        message: "Lecture not found",
      });
    }

    if (title) lecture.title = title;
    if (videoInfo?.videoUrl) lecture.videoUrl = videoInfo.videoUrl;
    if (videoInfo?.publicId) lecture.publicId = videoInfo.publicId;
    if (typeof isFreeForPreview !== "undefined") {
      lecture.isFreeForPreview = isFreeForPreview;
    }

    await lecture.save();

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    if (course && !course.lectures.includes(lecture._id)) {
      course.lectures.push(lecture._id);
      await course.save();
    }

    return res.status(200).json({
      success: true,
      message: "Lecture updated successfully",
      lecture,
    });
  } catch (error) {
    console.log(error);
  }
};

export const removeLecture = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const lecture = await Lecture.findByIdAndDelete(lectureId);

    // delete lecture video from cloudinary also
    if (lecture.publicId) {
      await deleteVideosFromCloudinary(lecture.publicId);
    }

    // remove lecture reference from associated course
    await Course.updateOne(
      { lectures: lectureId },
      { $pull: { lectures: lectureId } }
    );

    return res.status(200).json({
      success: true,
      message: "Lecture deleted successfully",
    });
  } catch (error) {
    console.log(error);
  }
};

export const getLectureById = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res.status(200).json({
        success: false,
        message: "Lecture not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Lecture fetched successfully",
      lecture,
    });
  } catch (error) {
    console.log(error);
  }
};