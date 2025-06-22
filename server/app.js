// 4W48ISgrd7lLJyPx
import express from "express"
import connectDB from "./database/db.js";
import dotenv from "dotenv"
import userRoute from "./routes/user.route.js"
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config()
const app = express()

connectDB()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:5174",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use("/user", userRoute)

const PORT=process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})