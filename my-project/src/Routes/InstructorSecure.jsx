import React from "react";
import { Route } from "react-router-dom";
import Dashboard from "../Pages/Common/Dashboard/Dashboard";
import CreateCourse from "../Pages/Instructors/CreateCourses";
import ManageCourse from "../Pages/Instructors/Managecourse";
import ManageStudents from "../Pages/Instructors/ManageStudent";
import StudentDetails from "../Pages/Instructors/studentDetails";
import EditCourse from "../Pages/Instructors/EditCourse";
import AddLecture from "../Pages/Instructors/AddLecture";

const InstructorRoutes = () => (
  <>
    <Route key="dashboard" path="/dashboard" element={<Dashboard />} />,
    <Route
      key="create-course"
      path="/instructor/create-course"
      element={<CreateCourse />}
    />
    <Route
      key="manage-course"
      path="/instructor/manage-course"
      element={<ManageCourse />}
    />

    <Route
      key="edit-course"
      path="/instructor/edit-course/:id"
      element={<EditCourse />}
    />
    ,
    <Route
    key="manage-students"
    path="/instructor/manage-students"
    element={<ManageStudents />}
    />
    ,

    <Route
    key="students-details"
    path={`/instructor/course/:id/students`}
    element={<StudentDetails />} 
    />

    <Route
    key="add-lecture"
    path="/instructor/course/:id/add-lecture"
    element={<AddLecture />} />

  </>
);

export default InstructorRoutes;
