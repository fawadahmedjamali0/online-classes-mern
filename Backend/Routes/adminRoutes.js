import express from "express";
import authMiddleware from "../Middleware/authMiddleware.js";
import {
  getAllUsers,
  updateUserRole,
  deleteUser,
  getAllCourses,
  updateCourseStatus,
  deleteCourse,
} from "../Controllers/adminController.js";
import { getSettings, updateSettings } from "../Controllers/settingController.js";

const router = express.Router();

// ✅ Users
router.get("/users", authMiddleware(["admin"]), getAllUsers);
router.patch("/users/:id/role", authMiddleware(["admin"]), updateUserRole);
router.delete("/users/:id", authMiddleware(["admin"]), deleteUser);

// ✅ Courses
router.get("/admin-courses", authMiddleware(["admin"]), getAllCourses);
router.patch("/admin-courses/:id/status", authMiddleware(["admin"]), updateCourseStatus);
router.delete("/admin-courses/:id", authMiddleware(["admin"]), deleteCourse);

// Setting
router.get("/settings", authMiddleware(["admin"]), getSettings);
router.put("/settings", authMiddleware(["admin"]), updateSettings);

export default router;
