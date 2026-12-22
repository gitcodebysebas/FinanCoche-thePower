import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Solo avisa: la API puede arrancar aunque Cloudinary falle
export async function comprobarCloudinary() {
    try {
        await cloudinary.api.ping();
        console.log("Cloudinary conectado");
    } catch (error) {
        console.warn("Cloudinary NO conectado:", error.error?.message ?? error.message);
    }
}

export default cloudinary;

