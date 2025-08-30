import mongoose from "mongoose";
import { required } from "zod/mini";

const urlSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, index: true },
    originalUrl: { type: String, required: true },
    visits: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Url", urlSchema);
