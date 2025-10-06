import { useEffect, useState } from "react";
import axios from "axios";
import config from "../../config";

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    platformName: "",
    supportEmail: "",
    defaultRole: "student",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.error("No token found");
          setLoading(false);
          return;
        }

        const { data } = await axios.get(
          `${config.apiBaseUrl}/admin/settings`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        // check if API returns {settings: {...}}
        setSettings(data.settings || data);
      } catch (err) {
        console.error("Failed to load settings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found");
        return;
      }

      await axios.put(
        `${config.apiBaseUrl}/admin/settings`,
        { settings }, // might need just "settings" depending on backend
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Settings updated ✅");
    } catch (err) {
      console.error("Failed to update settings:", err);
    }
  };

  if (loading) return <p>⏳ Loading settings...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Admin Settings</h2>

      <label className="block mb-2">Platform Name</label>
      <input
        type="text"
        value={settings.platformName}
        onChange={(e) =>
          setSettings({ ...settings, platformName: e.target.value })
        }
        className="border p-2 w-full mb-4"
      />

      <label className="block mb-2">Support Email</label>
      <input
        type="email"
        value={settings.supportEmail}
        onChange={(e) =>
          setSettings({ ...settings, supportEmail: e.target.value })
        }
        className="border p-2 w-full mb-4"
      />

      <label className="block mb-2">Default Role</label>
      <select
        value={settings.defaultRole}
        onChange={(e) =>
          setSettings({ ...settings, defaultRole: e.target.value })
        }
        className="border p-2 w-full mb-4"
      >
        <option value="student">Student</option>
        <option value="instructor">Instructor</option>
      </select>

      <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Save Settings
      </button>
    </div>
  );
};

export default AdminSettings;
