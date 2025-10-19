import {v2 as cloudinary} from 'cloudinary';

const connectCloudinary = async () => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARYNAME,
        api_secret: process.env.CLOUDINARY_SECRET_KEY,
        api_key: process.env.CLOUDINARY_API_KEY
    })
}

export default connectCloudinary;