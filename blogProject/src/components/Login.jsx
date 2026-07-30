import React from "react";
import { Input, Button } from "./index";
import { useForm } from "react-hook-form";
import authService from "../appwrite/auth";
import { useDispatch } from "react-redux";
import { login as authLogin } from "../store/AuthSlice";
import { Link } from "react-router-dom";

function Login() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();

  const login = async (data) => {
    authService.login(data).then((userData) => {
      if (userData) {
        dispatch(authLogin(userData));
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-50 px-4">
      <div className="w-full max-w-md bg-purple-700 rounded-2xl shadow-2xl p-5">
        <div className="text-center mb-5">
          <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
          <p className="text-purple-200 mt-2">
            Login to continue to your account
          </p>
        </div>

        <form onSubmit={handleSubmit(login)} className="space-y-2">
          <Input
            type="email"
            // label="Email"
            labelClassName="text-white"
            className="text-gray-700 bg-white"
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
            labelClassName="text-white"
            className="text-gray-700 bg-white"
            placeholder="Enter your password"
            {...register("password", {
              required: true,
            })}
          />

          <Button
            type="submit"
            className="w-full text-white font-semibold py-2 rounded-lg shadow-md transition-all duration-200 cursor-pointer"
            bgColor="bg-purple-500 hover:bg-purple-400 active:bg-purple-600"
          >
            Login
          </Button>
        </form>

        <p className="text-center text-purple-100 mt-6">
          Don't have an account?
          <Link to="/signup">
            <span className="ml-1 font-semibold text-white hover:underline cursor-pointer">
              Signup
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
