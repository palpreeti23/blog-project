import React from "react";
import { logout } from "../../store/AuthSlice";
import authService from "../../appwrite/auth";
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
      className={`flex items-center justify-center gap-2 w-1/3 py-1 rounded text-red-600 ${className}`}
    >
      <FaSignOutAlt className="mt-1 mr-1 text-red-500" />
      <span> Logout </span>
    </button>
  );
}

export default LogoutBtn;
