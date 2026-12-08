import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Header } from "./components";
import authService from "./services/auth";
import { login, logout } from "./store/AuthSlice";

// Wraps every page, so the session check runs whichever page is opened first
// (including after a refresh or from a shared link).
function Layout() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((userData) => dispatch(userData ? login(userData) : logout()))
      .finally(() => setLoading(false));
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <span className="h-8 w-8 rounded-full border-[3px] border-brand-200 border-t-brand-600 animate-spin" aria-label="Loading"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
