import React, { useEffect, useState} from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import config from "../../config";
import DashboardLayout from "../../Components/Layout";
import Chat from "../chat/chat"; // 👈 Import ChatBox

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeCourse, setActiveCourse] = useState(null); // 👈 Chat state

  const navigate = useNavigate();
  const { id } = useParams();

  const fetchEnrolledCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${config.apiBaseUrl}/enroll/my-courses`, {
        withCredentials: true,
      });
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrolledCourses();
  }, []);

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <DashboardLayout user={user}>
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">My Courses</h2>
        {loading ? (
          <p>Loading...</p>
        ) : courses.length === 0 ? (
          <p>No courses enrolled yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => {
              console.log(
                "Thumbnail URL:",
                `${config.apiBaseUrl}${course.thumbnail}`
              );
              return (
                <div key={course._id} className="border rounded-lg p-4 shadow">
                  <img
                    src={
                      course.thumbnail
                        ? `${config.apiBaseUrl}${course.thumbnail}`
                        : "https://via.placeholder.com/150"
                    }
                    alt={course.title}
                    className="w-full h-40 object-cover rounded mb-4"
                  />

                  <h3 className="text-lg font-semibold">{course.title}</h3>
                  <p className="text-gray-600">{course.description}</p>
                  <p className="font-bold mt-2">${course.price}</p>
                  <div className="flex gap-2 mt-3">
                    <button
                    onClick={() => navigate(`/continue-learning/course/${course._id}`)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer">
                      Continue Learning
                    </button>
                    <button
                      onClick={() => setActiveCourse(course)}
                      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer"
                    >
                      Chat with Instructor
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ✅ Chat Modal/Popup */}
      {activeCourse && (
        <div className="fixed bottom-4 right-4 w-96 bg-white shadow-lg border rounded-lg z-50">
          <div className="flex justify-between items-center bg-blue-600 text-white px-4 py-2 rounded-t-lg">
            <h3 className="font-semibold">Chat - {activeCourse.title}</h3>
            <button
              onClick={() => setActiveCourse(null)}
              className="text-white"
            >
              ✖
            </button>
          </div>
          <div className="p-4">
            <Chat courseId={activeCourse._id} user={user} />
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default MyCourses;
