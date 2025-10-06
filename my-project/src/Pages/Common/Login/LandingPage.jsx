import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import config from "../../../config";

const LandingPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await axios.get(`${config.apiBaseUrl}/courses/all`);
        setCourses(data.courses || []);
      } catch (err) {
        console.error("Failed to fetch courses", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter(
    (course) =>
      course.title?.toLowerCase().includes(search.toLowerCase()) ||
      course.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
      {/* Header */}
      <header className="flex justify-between items-center px-6 md:px-12 py-4 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <h1 className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] text-transparent bg-clip-text cursor-pointer">
          Online Classes
        </h1>
        <div className="flex gap-3">
          {/* Sign In Button */}
          <button
            onClick={() => navigate("/login")}
            className="relative px-5 py-2.5 rounded-lg font-medium text-[#3B82F6] border border-[#3B82F6] overflow-hidden group cursor-pointer"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] opacity-0 group-hover:opacity-100 transition" />
            <span className="relative group-hover:text-white ">Sign In</span>
          </button>

          {/* Sign Up Button with animated gradient border */}
          <button
            onClick={() => navigate("/register")}
            className="relative px-5 py-2.5 font-medium rounded-lg text-white bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] shadow-md
            before:absolute before:inset-0 before:rounded-lg before:p-[2px]
            before:bg-gradient-to-r before:from-[#06B6D4] before:via-[#3B82F6] before:to-[#06B6D4]
            before:animate-[spin_4s_linear_infinite] before:-z-10 hover:scale-105 transition cursor-pointer"
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20 bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#06B6D4] text-white relative overflow-hidden">
        {/* Decorative Blur Circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-cyan-400/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg"
        >
          Learn Anytime, Anywhere 🌍
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg md:text-xl max-w-2xl mb-8 opacity-90"
        >
          Discover hundreds of expert-led courses and unlock your potential with
          modern online learning.
        </motion.p>
        <motion.button
          onClick={() => {
            const el = document.getElementById("courses");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative px-6 py-3 font-semibold rounded-lg text-[#3B82F6] bg-white shadow-md hover:bg-gray-100 transition cursor-pointer"
        >
          Browse Courses
        </motion.button>
      </section>

      {/* Courses Section */}
      <main id="courses" className="p-6 md:p-12 flex-1">
        <h2 className="text-3xl font-bold text-center mb-6 text-[#111827]">
          Popular Courses
        </h2>

        {/* Search Bar */}
        <div className="flex justify-center mb-8">
          <div className="relative w-full sm:w-2/3 md:w-1/2">
            <input
              type="text"
              placeholder="🔍 Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-5 py-3 pl-12 rounded-lg border shadow-sm focus:ring-2 focus:ring-[#3B82F6] focus:outline-none"
            />
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">⏳ Loading courses...</p>
        ) : filteredCourses.length === 0 ? (
          <p className="text-center text-gray-500">
            No courses found. Try another search.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course._id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition transform"
              >
                {course.thumbnail && (
                  <img
                    src={`${config.apiBaseUrl}${course.thumbnail}`}
                    alt={course.title}
                    className="h-44 w-full object-cover"
                  />
                )}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {course.description?.slice(0, 100)}...
                  </p>
                  <p className="font-bold text-[#3B82F6] mb-4">
                    ${course.price}
                  </p>

                  {/* Animated gradient border enroll button */}
                  <button
                    onClick={() => navigate("/register")}
                    className="relative w-full py-2 font-medium text-white rounded-lg bg-gradient-to-r from-[#06B6D4] to-[#3B82F6]
                    before:-z-10 hover:scale-105 transition cursor-pointer"
                  >
                    Enroll Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#111827] py-6 text-center text-gray-400">
        © {new Date().getFullYear()} Online Classes | Built with ❤️ <br />
        <span className="text-[#06B6D4] font-semibold">
          Made by MERN Dev Fawad 🚀
        </span>
      </footer>
    </div>
  );
};

export default LandingPage;
