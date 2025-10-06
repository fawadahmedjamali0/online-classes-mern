import mongoose from "mongoose";

const settingSchema = new mongoose.Schema({
  platformName: { type: String, default: "Online Classes Project" },
  platformDescription: { type: String, default: "Learn online anytime" },
  supportEmail: { type: String, default: "support@example.com" },
  supportPhone: { type: String, default: "+123456789" },

  // Payments
  stripePublicKey: { type: String, default: "" },
  stripeSecretKey: { type: String, default: "" },
  currency: { type: String, default: "usd" },
  testMode: { type: Boolean, default: true },

  // Course rules
  autoApproveCourses: { type: Boolean, default: true },
  maxStudentsPerCourse: { type: Number, default: 100 },

  // User defaults
  defaultRole: { type: String, default: "student" },
  instructorApprovalRequired: { type: Boolean, default: true },
});

export default mongoose.model("Setting", settingSchema);
