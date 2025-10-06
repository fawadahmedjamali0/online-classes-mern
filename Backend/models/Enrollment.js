import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // 👈 Make sure your User model is named "User"
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course", // 👈 Make sure your Course model is named "Course"
      required: true,
    },
    enrolledAt: {
      type: Date,
      default: Date.now,
    },
    status: { type: String, enum: ["paid","pending","refunded"], default: "paid" }
},
  { timestamps: true }
);

// Prevent duplicate enrollments for same student + course
enrollmentSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

const Enrollment = mongoose.model("Enrollment", enrollmentSchema);

export default Enrollment;
