import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import mongoose from "mongoose";

// ✅ Browse available courses
export const browseCourses = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find all courses for student who arent already enrolled in
    const enrolled = await Enrollment.find({ studentId: userId }).select("courseId");
    const enrolledCourseIds = enrolled.map((en) => new mongoose.Types.ObjectId(en.courseId));

    console.log("Excluding enrolled courses:", enrolledCourseIds);

    // Exclude enrolled courses
    const availableCourses = await Course.find({
      _id: { $nin: enrolledCourseIds },
    });

    res.json({ success: true, courses: availableCourses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ My enrolled courses
export const myCourses = async (req, res) => {
  try {
    const userId = req.user.id;

    const enrollments = await Enrollment.find({ student: userId }).populate("course");
    const myCourses = enrollments.map((en) => en.course);

    res.json({ success: true, courses: myCourses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Enroll in a course
export const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    // Check if already enrolled
    const exists = await Enrollment.findOne({ student: userId, course: courseId });
    if (exists) {
      return res.status(400).json({ success: false, message: "Already enrolled" });
    }

    const enrollment = await Enrollment.create({
      student: userId,
      course: courseId,
    });

    res.json({ success: true, message: "Enrolled successfully", enrollment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
