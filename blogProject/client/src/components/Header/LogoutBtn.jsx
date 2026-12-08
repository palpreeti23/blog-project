import React from "react";
import { logout } from "../../store/AuthSlice";
import authService from "../../services/auth";
import { useDispatch } from "react-redux";
import { FaSignOutAlt } from "react-icons/fa";

function LogoutBtn({ className = "" }) {
  const dispatch = useDispatch();
  const logoutHandler = () => {
    authService.logOut().then(() => {
      dispatch(logout());
    });
  };
  return (
    <button
      onClick={logoutHandler}
      className={`flex items-center justify-center gap-2 rounded-full text-sm font-semibold text-red-600 transition-colors ${className}`}
    >
      <FaSignOutAlt className="text-red-500" />
      <span> Logout </span>
    </button>
  );
}

export default LogoutBtn;
