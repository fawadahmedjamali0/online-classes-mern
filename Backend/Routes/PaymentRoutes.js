import express from "express";
import {createCheckoutSession}  from "../Controllers/PaymentController.js";
import authMiddleware from "../Middleware/authMiddleware.js";

const router = express.Router();

// Student creates checkout session
router.post(
  "/create-checkout-session",
  authMiddleware(["student"]),
  createCheckoutSession
);

export default router;
