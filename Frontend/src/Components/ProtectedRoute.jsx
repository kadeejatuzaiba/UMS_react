import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const [isValid, setIsValid] = useState(null);

  const token = localStorage.getItem("token");

  // ✅ if logout happened
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data) {
          setIsValid(true);
        }
      } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setIsValid(false);
      }
    };

    checkUser();
  }, [token]);

  if (isValid === null) return <p>Loading...</p>;

  return isValid ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;