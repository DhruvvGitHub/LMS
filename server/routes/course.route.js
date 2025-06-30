import express from "express"
import { getUserProfile, login, logout, register, updateProfile } from "../controllers/user.controller.js"
import isAuthenticated from "../middlewares/isAuthenticated.js"
import upload from "../utils/multer.js"
import { createCourse, createLecture, editCourse, editLecture, getCourseById, getCourseLecture, getCreatorCourses, getLectureById, getPublishedCourse, removeLecture, searchCourse, togglePublishCourse } from "../controllers/course.controller.js"

const router = express.Router()

// couse routes 
router.route("/").post(isAuthenticated, createCourse)
router.route("/published-courses").get(isAuthenticated, getPublishedCourse)
router.route("/get").get(isAuthenticated, getCreatorCourses)
router.route("/edit/:id").put(isAuthenticated, upload.single("courseThumbnail"), editCourse)
router.route("/get/:id").get(isAuthenticated, getCourseById)
router.route("/search").get(isAuthenticated, searchCourse)
router.route("/:id").put(isAuthenticated, togglePublishCourse)

// lecture routes 
router.route("/:id/lecture").post(isAuthenticated, createLecture)
router.route("/:id/lecture").get(isAuthenticated, getCourseLecture)
router.route("/:id/lecture/:lectureId").post(isAuthenticated, editLecture)
router.route("/lecture/:lectureId").delete(isAuthenticated, removeLecture)
router.route("/lecture/:lectureId").get(isAuthenticated, getLectureById)

export default router;