import { useState } from "react";
import { Button, message, Spin } from "antd";
import axios from "axios";
import { loadStripe } from "@stripe/stripe-js";
import config from "../../config";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutButton = ({ courseId, price }) => {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    try {
      setLoading(true);

      // 🔹 Create checkout session on backend
      const { data } = await axios.post(
        `${config.apiBaseUrl}/payments/create-checkout-session`,
        { courseId },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // 🔹 Redirect to Stripe Checkout
      const stripe = await stripePromise;
      if (!stripe) {
        message.error("Stripe failed to initialize");
        return;
      }

      await stripe.redirectToCheckout({ sessionId: data.id });
    } catch (err) {
      console.error("Checkout error:", err);
      message.error(err.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button type="primary" onClick={handleCheckout} disabled={loading}>
      {loading ? <Spin size="small" /> : `Enroll for $${price}`}
    </Button>
  );
};

export default CheckoutButton;
