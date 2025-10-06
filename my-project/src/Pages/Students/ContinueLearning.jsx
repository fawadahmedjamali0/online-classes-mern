import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useParams } from "react-router-dom";
import config from "../../config";

function ContinueLearning() {
  const { id } = useParams();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Extract YouTube ID from URL
  const getYouTubeId = (url) => {
    try {
      const shortId = url.split("youtu.be/")[1];
      if (shortId) return shortId.substring(0, 11);
      const longIdMatch = url.match(/v=([a-zA-Z0-9_-]{11})/);
      if (longIdMatch) return longIdMatch[1];
      return null;
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const res = await axios.get(
          `${config.apiBaseUrl}/courses/course/${id}/show-lecture`,
          { withCredentials: true }
        );
        setVideos(res.data?.ShowLecture || []);
      } catch (err) {
        console.error("Failed to fetch lectures:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLectures();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
        Loading lectures...
      </div>
    );
  }

  if (!videos.length) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
        No lectures available.
      </div>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-12 text-gray-800"
        >
          Continue <span className="text-blue-600">Learning</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {videos.map((video, index) => {
            const youtubeId = getYouTubeId(video.video);
            if (!youtubeId) return null;

            return (
              <motion.div
                key={video._id || index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden transition hover:shadow-2xl"
              >
                {/* Embedded YouTube */}
                <div className="w-full h-64 md:h-72 lg:h-80">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${youtubeId}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{video.description}</p>
                  <a
                    href={`https://www.youtube.com/watch?v=${youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                  >
                    Continue
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ContinueLearning;
