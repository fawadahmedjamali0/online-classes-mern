import React, { useContext, useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "./Context/AuthContext";
import axios from "axios";
import config from "./config"

const ProtectedRoute = () => {
  const { user, setUser } = useContext(AuthContext); // get user from context
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        // Check if user is already logged in (session / cookie)
        const { data } = await axios.get( `${config.apiBaseUrl}/auth/me`, { withCredentials: true });
        if (data.user) {
          setUser(data.user); // update context
        }
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    if (!user) {
      verifyUser();
    } else {
      setLoading(false);
    }
  }, [user, setUser]);

  if (loading) {
    return <div>Loading...</div>; // or spinner
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
