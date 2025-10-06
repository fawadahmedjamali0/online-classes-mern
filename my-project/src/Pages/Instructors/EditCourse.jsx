import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import config from "../../config";

const EditCourse = () => {
  const { id } = useParams(); // course id from route
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    title: "",
    description: "",
    price: "",
    videos: [], // YouTube links
  });

  const [newVideo, setNewVideo] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch course details
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const { data } = await axios.get(`${config.apiBaseUrl}/courses/${id}`);
        setCourse({
          title: data.title,
          description: data.description,
          price: data.price,
          videos: data.videos || [],
        });
      } catch (err) {
        console.error("Error fetching course:", err);
      }
    };
    fetchCourse();
  }, [id]);

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const addVideo = () => {
    if (newVideo.trim()) {
      setCourse({ ...course, videos: [...course.videos, newVideo.trim()] });
      setNewVideo("");
    }
  };

  const removeVideo = (index) => {
    const updatedVideos = course.videos.filter((_, i) => i !== index);
    setCourse({ ...course, videos: updatedVideos });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(`${config.apiBaseUrl}/courses/${id}`, course);
      alert("✅ Course updated successfully!");
      navigate("/dashboard/courses");
    } catch (err) {
      console.error("Error updating course:", err);
      alert("❌ Failed to update course");
    } finally {
      setLoading(false);
    }
  };

  // Helper to convert YouTube link to embeddable format
  const getEmbedUrl = (url) => {
    const videoId = url.split("v=")[1]?.split("&")[0];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white shadow-lg rounded-lg mt-8">
      <h2 className="text-2xl font-bold mb-6 text-indigo-600">
        ✏️ Edit Course
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Course Title"
          value={course.title}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          required
        />
        <textarea
          name="description"
          placeholder="Course Description"
          value={course.description}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          rows={4}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Course Price"
          value={course.price}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          required
        />

        {/* Add YouTube Video Links */}
        <div className="flex gap-2">
          <input
            type="url"
            placeholder="Paste YouTube video link"
            value={newVideo}
            onChange={(e) => setNewVideo(e.target.value)}
            className="flex-1 p-3 border rounded-lg"
          />
          <button
            type="button"
            onClick={addVideo}
            className="px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            ➕ Add
          </button>
        </div>

        {/* Show added videos */}
        {course.videos.length > 0 && (
          <div className="mt-4 space-y-4">
            {course.videos.map((url, index) => (
              <div key={index} className="border rounded-lg p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 truncate w-3/4">
                    {url}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeVideo(index)}
                    className="text-red-500 hover:underline text-sm"
                  >
                    ❌ Remove
                  </button>
                </div>
                <iframe
                  width="100%"
                  height="200"
                  src={getEmbedUrl(url)}
                  title={`Video ${index}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              </div>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          {loading ? "⏳ Updating..." : "✅ Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default EditCourse;
