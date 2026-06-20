import mongoose from "mongoose";
import dotenv from "dotenv";
const config = dotenv.config();

if(!process.env.MONGO_URI) {
    console.error("MONGO_URI is not defined in environment variables");
}

