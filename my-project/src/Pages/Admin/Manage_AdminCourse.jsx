import { useEffect, useState } from "react";
import axios from "axios";
import config from "../../config";

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const token = localStorage.getItem("token");
      const { data } = await axios.get(`${config.apiBaseUrl}/admin/admin-courses`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCourses(data.courses);
    };
    fetchCourses();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Manage Courses</h2>
      <ul>
        {courses.map((c) => (
          <li key={c._id} className="border p-3 mb-2 rounded">
            <h3 className="font-semibold">{c.title}</h3>
            <p>Instructor: {c.instructorId?.name}</p>
            <p>Status: {c.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageCourses;
