import express from "express"
import isAuthenticated from "../middlewares/isAuthenticated.js"
import { createCheckoutSession, getAllPurchasedCourses, getCourseDetailsWithPurchaseStatus, stripeWebhook } from "../controllers/purchaseCourse.controller.js";

const router = express.Router()

// couse routes 
router.route("/checkout/create-checkout-session").post(isAuthenticated, createCheckoutSession)
router.route("/webhook").post(express.raw({type: "application/json"}), stripeWebhook)
router.route("/course/:courseId/detail-with-status").get(isAuthenticated, getCourseDetailsWithPurchaseStatus)

router.route("/").get(isAuthenticated, getAllPurchasedCourses)
export default router;