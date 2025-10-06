// src/pages/Dashboard.jsx
import React, { useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import DashboardLayout from "../../../Components/Layout";
import {
  FaBook,
  FaUserGraduate,
  FaChartLine,
  FaCog,
  FaPlus,
  FaTasks,
} from "react-icons/fa";

// ✅ Reusable Card component
const Card = ({ icon: Icon, title, path, gradient }) => (
  <Link
    to={path}
    className="flex flex-col items-center justify-center bg-white shadow-md
    rounded-2xl p-6 hover:shadow-xl hover:scale-105 transition transform duration-300"
  >
    <div
      className={`w-16 h-16 flex items-center justify-center rounded-full mb-4 text-white ${gradient}`}
    >
      <Icon className="text-3xl" />
    </div>
    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
  </Link>
);

const Dashboard = () => {
  const [loading] = useState(false);

  // ✅ Parse user once, memoized
  const user = useMemo(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser && storedUser !== "undefined"
        ? JSON.parse(storedUser)
        : null;
    } catch {
      return null;
    }
  }, []);

  // ✅ Redirect if no user
  if (!user) return <Navigate to="/login" replace />;

  // ✅ Show loading while fetching
  if (loading) {
    return (
      <DashboardLayout user={user}>
        <div className="p-6 text-center text-gray-500">Loading...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout user={user}>
      <div className="bg-gray-50 p-6 rounded-lg min-h-screen">
        <h1 className="text-2xl font-bold mb-8 text-gray-800">
          Welcome, {user.name} 👋
        </h1>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Student Dashboard */}
          {user.role === "student" && (
            <>
              <Card
                icon={FaBook}
                title="My Courses"
                path="/my-courses"
                gradient="bg-gradient-to-r from-blue-500 to-indigo-500"
              />
              <Card
                icon={FaUserGraduate}
                title="Available Courses"
                path="/available-courses"
                gradient="bg-gradient-to-r from-green-500 to-emerald-500"
              />
              {/* <Card
                icon={FaChartLine}
                title="Progress"
                path="/progress"
                gradient="bg-gradient-to-r from-purple-500 to-pink-500"
              /> */}
            </>
          )}

          {/* Instructor Dashboard */}
          {user.role === "instructor" && (
            <>
              <Card
                icon={FaPlus}
                title="Create Course"
                path="/instructor/create-course"
                gradient="bg-gradient-to-r from-cyan-500 to-blue-500"
              />
              <Card
                icon={FaBook}
                title="Manage Courses"
                path="/instructor/manage-course"
                gradient="bg-gradient-to-r from-indigo-500 to-violet-500"
              />
              <Card
                icon={FaTasks}
                title="Manage Students"
                path="/instructor/manage-students"
                gradient="bg-gradient-to-r from-green-500 to-teal-500"
              />
              <Card
                icon={FaChartLine}
                title="Edit Course"
                path="/instructor/edit-course/:id"
                gradient="bg-gradient-to-r from-purple-500 to-pink-500"
              />
              
            </>
          )}

          {/* Admin Dashboard */}
          {user.role === "admin" && (
            <>
              <Card
                icon={FaUserGraduate}
                title="Manage Users"
                path="/admin/users"
                gradient="bg-gradient-to-r from-red-500 to-orange-500"
              />
              <Card
                icon={FaBook}
                title="Manage Courses"
                path="/admin/courses"
                gradient="bg-gradient-to-r from-blue-500 to-indigo-500"
              />
              <Card
                icon={FaCog}
                title="Settings"
                path="/admin/settings"
                gradient="bg-gradient-to-r from-gray-600 to-gray-800"
              />
            </>
          )}

          {/* Fallback */}
          {!["student", "instructor", "admin"].includes(user.role) && (
            <p className="text-gray-600">
              No dashboard available for your role.
            </p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
