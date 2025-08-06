import React from "react";
import { useNavigate } from "react-router-dom";

export const CaptainLogout = () => {
  const navigate = useNavigate();

  // Mock logout logic
  setTimeout(() => {
    localStorage.removeItem("captain-token");
    navigate("/captain-login");
  }, 500);

  return <div>CaptainLogout</div>;
};

export default CaptainLogout;
