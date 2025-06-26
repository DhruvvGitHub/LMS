import express from "express"
import { getUserProfile, login, logout, register, updateProfile } from "../controllers/user.controller.js"
import isAuthenticated from "../middlewares/isAuthenticated.js"
import upload from "../utils/multer.js"
import { createCourse, createLecture, editCourse, getCourseById, getCourseLecture, getCreatorCourses } from "../controllers/course.controller.js"

const router = express.Router()

// couse routes 
router.route("/").post(isAuthenticated, createCourse)
router.route("/get").get(isAuthenticated, getCreatorCourses)
router.route("/edit/:id").put(isAuthenticated, upload.single("courseThumbnail"), editCourse)
router.route("/get/:id").get(isAuthenticated, getCourseById)

// lecture routes 
router.route("/:id/lecture").post(isAuthenticated, createLecture)
router.route("/:id/lecture").get(isAuthenticated, getCourseLecture)

export default router;