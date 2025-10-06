import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import config from "../../config";
import DashboardLayout from "../../Components/Layout";

function AddLecture() {
  const { id } = useParams();
  console.log(id);
  
  const [form, setForm] = useState({
    title: "",
    description: "",
    video: "",
  });
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!id) {
      toast.error("Course ID not found");
      return;
    }

    if (!form.title || !form.video) {
      toast.error("Title and video link are required");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${config.apiBaseUrl}/courses/course/${id}/add-lecture`, form, {
        withCredentials: true,
      });
      toast.success(res.data.message || "Lecture added!");
      setForm({ title: "", description: "", video: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add lecture");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
    <div className="max-w-xl mx-auto bg-white p-6 shadow rounded-lg">
      <h2 className="text-xl font-bold mb-4">Add New Lecture</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Lecture title"
          value={form.title}
          onChange={handleChange}
          disabled={loading}
          className="w-full border p-2 rounded disabled:opacity-50"
        />

        <textarea
          name="description"
          placeholder="Lecture description"
          value={form.description}
          onChange={handleChange}
          disabled={loading}
          className="w-full border p-2 rounded disabled:opacity-50"
        />

        <input
          type="text"
          name="video"
          placeholder="YouTube video link"
          value={form.video}
          onChange={handleChange}
          disabled={loading}
          className="w-full border p-2 rounded disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Adding..." : "Add Lecture"}
        </button>
      </form>
    </div>
    </DashboardLayout>
  );
}

export default AddLecture;
