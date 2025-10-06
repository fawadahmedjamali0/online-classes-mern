import Course from "../models/Course.js";
import { fileURLToPath } from "url";
import path from "path";

// ✅ Handle __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ================= Controllers =================

// Get created courses by instructors
export const getCreatedCoursesINS = async (req, res) => {
  try {
    const courses = await Course.find({ instructorId: req.user.id });
    res.json({ courses });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all courses for students
export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("instructorId", "name email");
    res.json({ courses });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get single course
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate(
      "instructorId",
      "name email"
    );
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create new course
export const createCourse = async (req, res) => {
  try {
    const { title, description, price,} = req.body;
    const thumbnail = req.file ? `/uploads/${req.file.filename}` : "";

    const newCourse = await Course.create({
      title,
      description,
      price,
      thumbnail,
      instructorId: req.user.id,
    });

    res
      .status(201)
      .json({ message: "Course created successfully", course: newCourse });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Add lectures or youtube videos links to a course

// Add a new lecture (title + description are for the lecture, not the course)
export const AddLectures = async (req, res) => {
  try {
    const { title, description, video } = req.body;
    const courseId = req.params.id;

    // ✅ basic validation
    if (!title || !video) {
      return res
        .status(400)
        .json({ message: "Lecture title and video link are required" });
    }

    // ✅ find course
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // ✅ create new lecture object
    const newLecture = { title, description, video };

    // ✅ add lecture to course
    course.videos.push(newLecture);
    await course.save();

    // ✅ return only the new lecture instead of whole course
    res.status(201).json({
      message: "Lecture added successfully",
      lecture: newLecture,
      courseId: course._id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Show lecture
export const ShowLecture = async (req, res) => {try {

    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ ShowLecture: course.videos });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Esko bad me dekhte hain eski strategy yeh gpt sy puchenge

// Update existing course
export const updateCourse = async (req, res) => {
  try {
    const { title, description, price, videos } = req.body;
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { title, description, price, videos },
      { new: true }
    );
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course updated", course });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete course
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
