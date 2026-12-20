requiere("dotenv").config();
const express = require("express");
const { connectDB } = require("./src/config/db.js");
import cors from "cors";

const app = express();

console.log(process.env.MONGO_URI)

connectDB();

app.listen(3000, () => {
  console.log("Servidor levantado en: http://localhost:5173/")
})