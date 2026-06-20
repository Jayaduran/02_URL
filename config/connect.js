import mongoose from "mongoose";

export function connectDB(uri) {
  return mongoose.connect(uri, {})
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });
}