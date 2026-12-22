import multer from "multer";
import pkg from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const { CloudinaryStorage } = pkg;

const crearSubida = (folder, formatos, type = "upload") =>
    multer({
        storage: new CloudinaryStorage({
        cloudinary,
        params: { folder, allowed_formats: formatos, type },
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    });

export const subirAvatar = crearSubida("coches/usuarios", ["jpg", "jpeg", "png", "webp"]);
export const subirFotos = crearSubida("coches/vehiculos", ["jpg", "jpeg", "png", "webp"]);
export const subirDocumentos = crearSubida("coches/documentos", ["pdf", "jpg", "jpeg", "png"], "authenticated");
