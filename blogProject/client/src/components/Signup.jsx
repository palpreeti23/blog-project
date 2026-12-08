import React, { useState } from "react";
import { Input, Button } from "./index";
import { useForm } from "react-hook-form";
import authService from "../services/auth";
import { useDispatch } from "react-redux";
import { login } from "../store/AuthSlice";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Signing up also logs the user in, so go straight to the home page.
  const create = async (data) => {
    setError("");
    setSubmitting(true);
    try {
      const userData = await authService.createAccount(data);
      dispatch(login(userData));
      navigate("/");
    } catch (err) {
      setError(err.message || "Could not create your account. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50 bg-[radial-gradient(ellipse_at_top,var(--color-brand-100),transparent_60%)] px-4 py-16">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-900/5 ring-1 ring-slate-200 p-8 md:p-10">
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900">Create an Account</h2>
          <p className="text-slate-500 text-sm mt-2">Sign up to get started</p>
        </div>

        {error && (
          <p
            role="alert"
            className="mb-5 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700 ring-1 ring-red-200"
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit(create)} className="space-y-2">
          <Input
            type="text"
            // label="Name"
            labelClassName="text-slate-700"
            className=""
            placeholder="Enter your name"
            {...register("name", {
              required: true,
            })}
          />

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
            {submitting ? "Creating account..." : "Signup"}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?
          <Link to="/login">
            <span className="ml-1 font-semibold text-brand-600 hover:text-brand-700 hover:underline underline-offset-4 cursor-pointer">
              Login
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
