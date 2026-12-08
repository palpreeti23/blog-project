import React, { useState } from "react";
import { Input, Button } from "./index";
import { useForm } from "react-hook-form";
import authService from "../services/auth";
import { useDispatch } from "react-redux";
import { login as authLogin } from "../store/AuthSlice";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const login = async (data) => {
    setError("");
    setSubmitting(true);
    try {
      const userData = await authService.login(data);
      dispatch(authLogin(userData));
      navigate("/");
    } catch (err) {
      setError(err.message || "Could not log in. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50 bg-[radial-gradient(ellipse_at_top,var(--color-brand-100),transparent_60%)] px-4 py-16">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-900/5 ring-1 ring-slate-200 p-8 md:p-10">
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900">Welcome Back</h2>
          <p className="text-slate-500 text-sm mt-2">
            Login to continue to your account
          </p>
        </div>

        {error && (
          <p
            role="alert"
            className="mb-5 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700 ring-1 ring-red-200"
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit(login)} className="space-y-2">
          <Input
            type="email"
            // label="Email"
            labelClassName="text-slate-700"
            className=""
            placeholder="Enter your email"
            {...register("email", {
              required: true,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
          />

          <Input
            type="password"
            // label="Password"
            labelClassName="text-slate-700"
            className=""
            placeholder="Enter your password"
            {...register("password", {
              required: true,
            })}
          />

          <Button
            type="submit"
            disabled={submitting}
            className="w-full text-white font-semibold py-3 rounded-lg shadow-sm transition-all duration-200 cursor-pointer"
            bgColor="bg-brand-600 hover:bg-brand-700 active:bg-brand-800 shadow-md shadow-brand-900/20"
          >
            {submitting ? "Logging in..." : "Login"}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?
          <Link to="/signup">
            <span className="ml-1 font-semibold text-brand-600 hover:text-brand-700 hover:underline underline-offset-4 cursor-pointer">
              Signup
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
