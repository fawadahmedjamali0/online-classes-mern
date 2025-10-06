// controllers/paymentController.js
import dotenv from "dotenv";
dotenv.config();

import Stripe from "stripe";
import Course from "../models/Course.js";
import User from "../models/user.js";
import Enrollment from "../models/Enrollment.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// POST /api/payments/create-checkout-session  (auth: student)
export const createCheckoutSession = async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = req.user.id; // from auth middleware

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    // Prevent duplicate enrollment
    const already = await Enrollment.findOne({ studentId: userId, courseId });
    if (already) return res.status(400).json({ message: "Already enrolled" });

    const user = await User.findById(userId);

    const unitAmount = Math.round(Number(course.price || 0) * 100); // cents

    // ✅ Build safe thumbnail URL for Stripe (only HTTPS accepted)
    let imageUrl = null;
    if (course.thumbnail) {
      if (course.thumbnail.startsWith("https://")) {
        imageUrl = course.thumbnail; // fully valid
      } else {
        console.warn(
          `⚠️ Skipping invalid thumbnail for course "${course.title}": ${course.thumbnail}`
        );
      }
    }

    // ✅ Validate frontend/backend URLs
    if (!process.env.FRONTEND_URL?.startsWith("http")) {
      throw new Error(
        `Invalid FRONTEND_URL in .env: "${process.env.FRONTEND_URL}". Must start with http:// or https://`
      );
    }
    if (process.env.BACKEND_URL && !process.env.BACKEND_URL.startsWith("http")) {
      throw new Error(
        `Invalid BACKEND_URL in .env: "${process.env.BACKEND_URL}". Must start with http:// or https://`
      );
    }

    // ✅ Create Stripe session
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: user?.email,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: course.title || "Untitled Course",
              description: course.description?.slice(0, 200) || "No description",
              images: imageUrl ? [imageUrl] : [], // ✅ safe: only HTTPS
            },
            unit_amount: unitAmount,
          },
          quantity: 1,
        },
      ],
      metadata: { userId, courseId },
      success_url: `${process.env.FRONTEND_URL}/payment-success?courseId=${course._id}`,
      cancel_url: `${process.env.FRONTEND_URL}/course/${course._id}?canceled=1`,
    });

    return res.json({ id: session.id, url: session.url });
  } catch (err) {
    console.error("createCheckoutSession error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
      debug: {
        frontend: process.env.FRONTEND_URL,
        backend: process.env.BACKEND_URL,
      },
    });
  }
};
