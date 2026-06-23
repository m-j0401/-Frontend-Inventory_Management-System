import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import AuthLayout from "../components/auth/AuthLayout";

import { loginUser } from "../services/authService";

import useAuth from "../hooks/useAuth";

function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {

    try {

      setLoading(true);

      const response =
        await loginUser(data);

      login(
        response.data.token,
        response.data.user
      );

      navigate("/dashboard");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <AuthLayout title="Login">

      <form
        onSubmit={handleSubmit(
          onSubmit
        )}
      >

        <div className="mb-4">

          <label>Email</label>

          <input
            type="email"
            className="
            border
            w-full
            p-2
            rounded"
            {...register(
              "email",
              {
                required:
                  "Email required"
              }
            )}
          />

          <p className="text-red-500">
            {errors.email?.message}
          </p>

        </div>

        <div className="mb-4">

          <label>Password</label>

          <input
            type="password"
            className="
            border
            w-full
            p-2
            rounded"
            {...register(
              "password",
              {
                required:
                  "Password required"
              }
            )}
          />

          <p className="text-red-500">
            {errors.password?.message}
          </p>

        </div>

        <button
          disabled={loading}
          className="
          bg-blue-600
          text-white
          w-full
          p-2
          rounded"
        >
          {
            loading
              ? "Logging..."
              : "Login"
          }
        </button>

      </form>

      <div
        className="
        mt-4
        text-center"
      >

        <Link
          to="/register"
          className="
          text-blue-600"
        >
          Create Account
        </Link>

      </div>

    </AuthLayout>
  );
}

export default Login;