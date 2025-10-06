import { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import config from "../../config";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("loading");
  const calledRef = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;

    const confirmEnrollment = async () => {
      const courseId = searchParams.get("courseId");

      if (!courseId) {
        setStatus("error");
        return;
      }

      try {
        await axios.post(
          `${config.apiBaseUrl}/enroll/confirm`,
          { courseId },
          { withCredentials: true }
        );
        console.log("Enrollment saved ✅");
        setStatus("success");
      } catch (err) {
        console.error("Enrollment confirm failed:", err);
        setStatus("error");
      }
    };

    confirmEnrollment();
  }, [searchParams]);

  const renderContent = () => {
    const button = (
      <button
        onClick={() => navigate("/dashboard")}
        className="mt-8 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition cursor-pointer"
      >
        Go to Dashboard
      </button>
    );

    if (status === "loading") {
      return (
        <div className="flex flex-col items-center justify-center mt-20">
          <div className="text-4xl mb-4 animate-spin">⏳</div>
          <div className="text-lg">Verifying your payment...</div>
        </div>
      );
    } else if (status === "success") {
      return (
        <div className="flex flex-col items-center justify-center mt-20">
          <div className="text-6xl mb-6 text-green-500">✅</div>
          <div className="text-4xl font-bold text-center">
            Payment Successful!<br />
            Your course has been enrolled.
          </div>
          {button}
        </div>
      );
    } else {
      return (
        <div className="flex flex-col items-center justify-center mt-20">
          <div className="text-6xl mb-6 text-red-500">❌</div>
          <div className="text-4xl font-bold text-center">
            Payment Unsuccessful!<br />
            Please try again or contact support.
          </div>
          {button}
        </div>
      );
    }
  };

  return <>{renderContent()}</>;
};

export default PaymentSuccess;
