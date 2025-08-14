import mongoose from "mongoose";

const AboutSchema = new mongoose.Schema({
  name: String,
  age: Number,
  skills: [String],
  about: String
});

export default mongoose.models.About || mongoose.model("About", AboutSchema);