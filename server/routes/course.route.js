import express from "express"
import { getUserProfile, login, logout, register, updateProfile } from "../controllers/user.controller.js"
import isAuthenticated from "../middlewares/isAuthenticated.js"
import upload from "../utils/multer.js"
import { createCourse, getCreatorCourses } from "../controllers/course.controller.js"

const router = express.Router()

router.route("/").post(isAuthenticated, createCourse)
router.route("/get").get(isAuthenticated, getCreatorCourses)
// router.route("/logout").get(isAuthenticated, logout)
// router.route("/profile").get(isAuthenticated, getUserProfile)
// router.route("/profile/update").put(isAuthenticated, upload.single("profilePhoto"), updateProfile)

export default router;