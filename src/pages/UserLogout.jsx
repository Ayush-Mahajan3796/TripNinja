import React from "react";
import { useNavigate } from "react-router-dom";

export const UserLogout = () => {
  const navigate = useNavigate();

  // Mock logout logic
  setTimeout(() => {
    localStorage.removeItem("token");
    navigate("/login");
  }, 500);

  return <div>UserLogout</div>;
};

export default UserLogout;
