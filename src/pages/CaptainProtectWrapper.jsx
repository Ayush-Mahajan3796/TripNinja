import React, { useContext, useEffect, useState } from "react";
import { CaptainDataContext } from "../context/CapatainContext";
import { useNavigate } from "react-router-dom";

const CaptainProtectWrapper = ({ children }) => {
  const token = localStorage.getItem("captain-token");
  const navigate = useNavigate();
  const { captain, setCaptain } = useContext(CaptainDataContext);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate("/captain-login");
      return;
    }

    // Mock authentication check
    setTimeout(() => {
      const mockCaptain = {
        email: "captain@example.com",
        name: "Captain John",
        vehicle: {
          model: "Toyota Camry",
          plateNumber: "ABC123",
        },
      };
      setCaptain(mockCaptain);
      setIsLoading(false);
    }, 500);
  }, [token]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
};

export default CaptainProtectWrapper;
