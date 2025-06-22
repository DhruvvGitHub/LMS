import { v2 as cloudinary } from 'cloudinary'

import dotenv from "dotenv"
dotenv.config()

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
})

export const uploadMedia = async (file) => {
    try {
        const uploadResponse = await cloudinary.uploader.upload(file, {
            resource_type: "auto"
        })
        return uploadResponse
    } catch (error) {
        console.log(error);
    }
}


export const deleteImagesFromCloudinary = async (puclicId) => {
    try {
        await cloudinary.uploader.destroy(puclicId)
    } catch (error) {
        console.log(error);
    }
}


export const deleteVideosFromCloudinary = async (puclicId) => {
    try {
        await cloudinary.uploader.destroy(puclicId), {
            resource_type: "video"
        }
    } catch (error) {
        console.log(error);
    }
}