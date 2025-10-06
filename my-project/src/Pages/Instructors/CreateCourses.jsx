import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import config from "../../config";
import DashboardLayout from "../../Components/Layout";

const CreateCourses = () => {
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    title: "",
    description: "",
    price: "",
    thumbnail: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };


  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCourse({ ...course, thumbnail: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      
      const formData = new FormData();
      formData.append("title", course.title);
      formData.append("description", course.description);
      formData.append("price", course.price);
      if (course.thumbnail) formData.append("thumbnail", course.thumbnail);

      await axios.post(`${config.apiBaseUrl}/courses/create-course`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Course created successfully!");
      navigate("/instructor/manage-course");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto p-8 bg-white shadow-2xl rounded-2xl mt-8 border border-gray-200">
        <h2 className="text-3xl font-extrabold mb-6 text-indigo-700 text-center">
          🎓 Create New Course
        </h2>

        {error && (
          <p className="text-red-500 mb-4 text-center font-semibold">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              Course Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter course title"
              value={course.title}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              Course Description
            </label>
            <textarea
              name="description"
              placeholder="Write about your course..."
              value={course.description}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
              rows={5}
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              Price (USD)
            </label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={course.price}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          {/* Thumbnail Upload */}
          <div>
            <label className="block font-medium mb-2 text-gray-700">
              Course Thumbnail
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleThumbnailChange}
              className="block w-full text-sm text-gray-600 border rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
            />
            {preview && (
              <div className="mt-4">
                <img
                  src={preview}
                  alt="Thumbnail Preview"
                  className="w-full max-h-64 object-cover rounded-lg shadow-md"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold text-lg hover:bg-indigo-700 shadow-md transition cursor-pointer"
          >
            {loading ? "Creating..." : "Create Course"}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default CreateCourses;
