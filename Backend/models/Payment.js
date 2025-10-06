import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  amount: Number, // cents
  currency: { type: String, default: "usd" },
  providerSessionId: String,
  status: String
}, { timestamps: true });

export default mongoose.model("Payment", schema);
