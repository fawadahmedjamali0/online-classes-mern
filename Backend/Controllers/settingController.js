import Setting from "../models/Setting.js";

// ✅ Get settings
export const getSettings = async (req, res) => {
  try {
    const settings = await Setting.findOne();
    if (!settings) {
      const newSettings = await Setting.create({});
      return res.json(newSettings);
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Update settings
export const updateSettings = async (req, res) => {
  try {
    const settings = await Setting.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json({ message: "Settings updated", settings });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
