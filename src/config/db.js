import mongoose from "mongoose";
const mongoose = require("mongoose");



const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connectado con éxito");
  } catch (error) {
    console.log("Fallo en la conexón con la BBDD");
  }
}

module.export = { connectDB }

// export async function connectDB() {
//   if (!process.env.MONGO_URI) {
//     throw new Error("Falta MONGO_URI en el archivo .env");
//   }
//   await mongoose.connect(process.env.MONGO_URI);
//   console.log(`MongoDB conectado: ${mongoose.connection.name}`);
// }
