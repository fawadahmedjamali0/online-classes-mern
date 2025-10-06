import React from "react";
import { Route } from "react-router-dom";
import Dashboard from "../Pages/Common/Dashboard/Dashboard";
import MyCourses from "../Pages/Students/MyCourses";
import AvailableCourses from "../Pages/Students/AvailableCourses";
import PaymentSuccess from "../Pages/Students/PaymentSuccess";
import ContinueLearning from "../Pages/Students/ContinueLearning";

const StudentRoutes = () => (
  <>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/my-courses" element={<MyCourses />} />
    <Route path="/available-courses" element={<AvailableCourses />} />
    <Route path="/payment-success" element={<PaymentSuccess />} />
    <Route path="/continue-learning/:course/:id" element={<ContinueLearning />} />
  </>
);

export default StudentRoutes;
