import express from "express"
import { getUserProfile, login, logout, register, updateProfile } from "../controllers/user.controller.js"
import isAuthenticated from "../middlewares/isAuthenticated.js"
import upload from "../utils/multer.js"
import { createCourse, editCourse, getCourseById, getCreatorCourses } from "../controllers/course.controller.js"

const router = express.Router()

router.route("/").post(isAuthenticated, createCourse)
router.route("/get").get(isAuthenticated, getCreatorCourses)
router.route("/edit/:id").put(isAuthenticated, upload.single("courseThumbnail"), editCourse)
router.route("/get/:id").get(isAuthenticated, getCourseById)
// router.route("/profile/update").put(isAuthenticated, upload.single("profilePhoto"), updateProfile)

export default router;