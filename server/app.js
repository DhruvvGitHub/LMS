// 4W48ISgrd7lLJyPx
import express from "express"
import connectDB from "./database/db.js";
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import cors from "cors";
import userRoute from "./routes/user.route.js"
import courseRoute from "./routes/course.route.js"
import mediaRoute from "./routes/media.route.js"
import purchaseRoute from "./routes/purchaseCourse.route.js"
import courseProgressRoute from "./routes/courseProgress.route.js"

dotenv.config()
const app = express()

connectDB()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use("/user", userRoute)
app.use("/course", courseRoute)
app.use("/media", mediaRoute)
app.use("/purchase", purchaseRoute)
app.use("/progress", courseProgressRoute)



const PORT=process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})