import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function AuthLayout({ authentication = true, children }) {
  const authStatus = useSelector((state) => state.auth.status);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (authentication && authStatus != authentication) {
      navigate("/login");
    } else if (!authentication && authStatus != authentication) {
      navigate("/");
    }
    setLoading(false);
  }, [navigate, authStatus, authentication]);

  if (loading) {
    return <p className="py-24 text-center text-sm font-medium tracking-wide text-slate-400 animate-pulse">loading...</p>;
  }

  return <div>{children}</div>;
}

export default AuthLayout;
