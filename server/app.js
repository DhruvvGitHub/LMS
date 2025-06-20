// 4W48ISgrd7lLJyPx
import express from "express"
import connectDB from "./database/db.js";
import dotenv from "dotenv"
import userRoute from "./routes/user.route.js"
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express()
dotenv.config()

connectDB()

app.use(express.json())
app.use(cookieParser())
app.use(cors({}))

app.use("/user", userRoute)

const PORT=process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})