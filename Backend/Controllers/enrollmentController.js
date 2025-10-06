// controllers/enrollmentController.js
import mongoose from "mongoose";
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";


function getSanitizedCourseId(req) {
  const raw = req.params?.id ?? req.body?.courseId ?? req.body?.id ?? req.query?.courseId ?? req.query?.id;
  if (raw === undefined || raw === null) return { raw, courseId: null };

  let courseId = String(raw).trim();

  // strip leading colon if user passed ":id"
  if (courseId.startsWith(":")) courseId = courseId.slice(1);

  // strip surrounding quotes if present
  if ((courseId.startsWith('"') && courseId.endsWith('"')) ||
      (courseId.startsWith("'") && courseId.endsWith("'"))) {
    courseId = courseId.slice(1, -1);
  }

  return { raw, courseId };
}

// POST /api/enroll/confirm (student confirms enrollment)
export const confirmEnrollment = async (req, res) => {
  try {
    const { raw, courseId } = getSanitizedCourseId(req);
    console.log("confirmEnrollment - raw courseId:", raw, "sanitized:", courseId);

    if (!courseId) {
      return res.status(400).json({
        message: "courseId missing",
        debug: { raw, params: req.params, query: req.query, body: req.body },
      });
    }

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({
        message: "Invalid course ID",
        debug: { courseId, length: courseId.length },
      });
    }

    // ✅ Check if course exists
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    // ✅ Make it idempotent: if already enrolled, return success instead of error
    let enrollment = await Enrollment.findOne({
      studentId: req.user.id,
      courseId,
    });

    if (enrollment) {
      return res.status(200).json({
        message: "Already enrolled in this course",
        enrollment,
      });
    }

    // ✅ Create new enrollment
    enrollment = await Enrollment.create({
      studentId: req.user.id,
      courseId,
      status: "paid",
    });

    return res.status(201).json({ message: "Enrollment confirmed", enrollment });
  } catch (error) {
    console.error("Confirm Enrollment error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// GET /api/enroll/my-courses (student)
export const getEnrolledCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ studentId: req.user.id }).populate("courseId");
    const courses = enrollments.map((e) => e.courseId).filter(Boolean);
    res.json({ courses });
  } catch (error) {
    console.error("Get Enrolled Courses error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/enroll/course/:id/students (instructor)
export const getCourseStudents = async (req, res) => {
  try {
    const { raw, courseId } = getSanitizedCourseId(req);
    console.log("getCourseStudents - raw courseId:", raw, "sanitized:", courseId);

    if (!courseId) {
      return res.status(400).json({
        message: "courseId missing",
        debug: { raw, params: req.params, query: req.query, body: req.body },
      });
    }

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({
        message: "Invalid course ID",
        debug: { courseId, length: courseId.length }
      });
    }

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    if (String(course.instructorId) !== String(req.user.id)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const enrollments = await Enrollment.find({ courseId }).populate("studentId", "name email");
    res.json({ students: enrollments.map((e) => e.studentId) });
  } catch (error) {
    console.error("Get Course Students error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
