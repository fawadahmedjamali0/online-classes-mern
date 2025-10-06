import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import config from "../../config";
import Chat from "../chat/chat"; // 👈 ChatBox import

const ManageStudents = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCourse, setActiveCourse] = useState(null); // 👈 chat state
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  

  useEffect(() => {
    const fetchCourses = async () => {
      try {

        const { data } = await axios.get(
          `${config.apiBaseUrl}/courses/my-courses`,
          { withCredentials: true }
        );

        setCourses(data.courses || []);
      } catch (err) {
        console.error("Failed to load courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <p>⏳ Loading courses...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Manage Students</h2>

      {courses.length === 0 ? (
        <p>No courses created yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div
              key={course._id}
              className="border rounded-lg shadow-md p-4 bg-white"
            >
              <h3 className="text-lg font-bold mb-2">{course.title}</h3>
              <p className="text-gray-600 mb-3">{course.description}</p>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    navigate(`/instructor/course/${course._id}/students`)
                  }
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Students
                </button>
                <button
                  onClick={() => setActiveCourse(course)}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Chat
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ✅ Chat Modal */}
      {activeCourse && (
        <div className="fixed bottom-4 right-4 w-96 bg-white shadow-lg border rounded-lg z-50">
          <div className="flex justify-between items-center bg-blue-600 text-white px-4 py-2 rounded-t-lg">
            <h3 className="font-semibold">Chat - {activeCourse.title}</h3>
            <button onClick={() => setActiveCourse(null)} className="text-white">
              ✖
            </button>
          </div>
          <div className="p-4">
            <Chat courseId={activeCourse._id} user={user} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageStudents;
