import { Course } from "../models/course.model.js";

export const createCourse = async(req, res) => {
    try {
        const {title, category} = req.body
        if(!title || !category) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

            const course = await Course.create({
                title,
                category
            })
            return res.status(201).json({
                success: true,
                message: "Course created successfully"
            })
    } catch (error) {
        console.log(error);
    }
}