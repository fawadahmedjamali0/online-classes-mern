import express from "express";
import authMiddleware from "../Middleware/authMiddleware.js";
import {
  getEnrolledCourses,
  getCourseStudents,
  confirmEnrollment
} from "../Controllers/enrollmentController.js";

const router = express.Router();

// Student confirms enrollment after payment
router.post(
  "/confirm",
  authMiddleware(["student"]),
  confirmEnrollment
);

// Student: My enrolled courses
router.get("/my-courses", authMiddleware(["student"]), getEnrolledCourses);

// Instructor: See students in a course
router.get(
  "/course/:id/students",
  authMiddleware(["instructor"]),
  getCourseStudents
);

export default router;
