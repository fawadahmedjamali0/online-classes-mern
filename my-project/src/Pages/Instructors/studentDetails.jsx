import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import config from "../../config";

const StudentDetails = () => {
  const { id: courseId } = useParams();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("Not authenticated");
          setLoading(false);
          return;
        }

        const { data } = await axios.get(
          `${config.apiBaseUrl}/enroll/course/${courseId}/students`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setStudents(data.students || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load students");
      } finally {
        setLoading(false);
      }
    };

    if (courseId) fetchStudents();
  }, [courseId]);

  if (loading) return <p>⏳ Loading students...</p>;
  if (error) return <p className="text-red-500">❌ {error}</p>;

  return (
    <div className="mt-4">
      {students.length === 0 ? (
        <p>No students enrolled yet.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-3 py-2">#</th>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, idx) => (
              <tr key={student._id}>
                <td className="border px-3 py-2">{idx + 1}</td>
                <td className="border px-3 py-2">{student.name}</td>
                <td className="border px-3 py-2">{student.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentDetails;
