import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  thumbnail: {
    type: String,
    default: "",
  },
 videos: [
    {
      title: { type: String, required: true },
      description: String,
      video: { type: String, required: true }, // YouTube link
    },
  ], // store YouTube URLs
  
  instructorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",  // ✅ Tumhara User model
    required: true,
  },
}, { timestamps: true });

const Course = mongoose.model("Course", courseSchema);
export default Course;
