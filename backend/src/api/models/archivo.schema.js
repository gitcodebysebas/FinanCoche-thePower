import mongoose from "mongoose";

export default new mongoose.Schema({ url: String, publicId: String, formato: String, tipo: String }, { _id: false });
