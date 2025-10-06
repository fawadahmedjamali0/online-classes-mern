import express from "express";
import {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getCreatedCoursesINS,
  AddLectures,
  ShowLecture
} from "../Controllers/courseController.js";
import authMiddleware from "../Middleware/authMiddleware.js"
import upload from "../Middleware/uploadMiddleware.js";


const router = express.Router();

router.get("/my-courses" , authMiddleware(["instructor"]), getCreatedCoursesINS)
router.get("/all", getAllCourses);
router.get("/course/:id", getCourseById);
router.post("/create-course",  authMiddleware(["instructor"]), upload.single("thumbnail"),createCourse);
router.post("/course/:id/add-lecture", authMiddleware(["instructor"]), AddLectures);
router.get("/course/:id/show-lecture", authMiddleware(), ShowLecture);
router.put("/edit-course/:id",  authMiddleware, updateCourse);
router.delete("/delete/:id", deleteCourse);

export default router;