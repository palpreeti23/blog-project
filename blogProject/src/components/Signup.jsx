import React from "react";
import { Input, Button } from "./index";
import { useForm } from "react-hook-form";
import authService from "../appwrite/auth";
import { useDispatch } from "react-redux";
import { login } from "../store/AuthSlice";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const create = async (data) => {
    const session = await authService.createAccount(data);

    if (session) {
      const userData = await authService.getCurrentUser();

      if (userData) {
        dispatch(login(userData));
        navigate("/");
      }
    }

    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-50 px-4">
      <div className="w-full max-w-md bg-purple-700 rounded-2xl shadow-2xl p-5">
        <div className="text-center mb-3">
          <h2 className="text-3xl font-bold text-white">Create an Account</h2>
          <p className="text-purple-200 mt-2">Sign up to get started</p>
        </div>

        <form onSubmit={handleSubmit(create)} className="space-y-2">
          <Input
            type="text"
            // label="Name"
            labelClassName="text-white"
            className="text-gray-700 bg-white"
            placeholder="Enter your name"
            {...register("name", {
              required: true,
            })}
          />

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
            Signup
          </Button>
        </form>

        <p className="text-center text-purple-100 mt-6">
          Already have an account?
          <Link to="/login">
            <span className="ml-1 font-semibold text-white hover:underline cursor-pointer">
              Login
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
