import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  url: { type: String, required: true },
  createdAt: { type: String, required: true },
  shortUrl: { type: String, required: true },
},
{timestamps: true});

const Url = mongoose.model("Url", urlSchema);
export default Url;