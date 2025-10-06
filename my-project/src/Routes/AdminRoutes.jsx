import React from "react";
import { Route } from "react-router-dom";
import Dashboard from "../Pages/Common/Dashboard/Dashboard";
import ManageUsers from "../Pages/Admin/Manageuser";
import AdminSettings from "../Pages/Admin/Setting";
import ManageCourses from "../Pages/Admin/Manage_AdminCourse";
const AdminRoutes = () => [
  <Route key="dashboard" path="/dashboard" element={<Dashboard />} />,
  <Route key="users" path="/admin/users" element={<ManageUsers />} />,
  <Route key="admin-courses" path="/admin/courses" element={<ManageCourses />} />,
  <Route path="/admin/settings" element={<AdminSettings />} />
];

export default AdminRoutes;
