import express from "express";
import authMiddleware from "../Middleware/authMiddleware.js";
import {
  browseCourses,
  myCourses,
  enrollCourse,
} from "../Controllers/studentController.js";

const router = express.Router();

// Student routes
router.get("/browseCourses", authMiddleware(["student"]), browseCourses);
router.get("/my-courses", authMiddleware(["student"]), myCourses);
router.post("/enroll/:courseId", authMiddleware(["student"]), enrollCourse);

export default router;