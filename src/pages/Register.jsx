import { useState } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  useForm
} from "react-hook-form";

import AuthLayout
from "../components/auth/AuthLayout";

import {
  registerUser
} from "../services/authService";

function Register() {

  const navigate =
    useNavigate();

  const [loading,setLoading] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState:{
      errors
    }
  } = useForm();

  const onSubmit =
  async(data)=>{

    try{

      setLoading(true);

      await registerUser(data);

      navigate("/login");

    }catch(error){

      alert(
        error.response?.data?.message ||
        "Registration failed"
      );

    }finally{

      setLoading(false);

    }
  };

  return (

    <AuthLayout
      title="Register"
    >

      <form
        onSubmit={
          handleSubmit(onSubmit)
        }
      >

        <div className="mb-4">

          <label>
            Full Name
          </label>

          <input
            className="
            border
            p-2
            rounded
            w-full"
            {...register(
              "fullName",
              {
                required:
                "Full Name Required"
              }
            )}
          />

        </div>

        <div className="mb-4">

          <label>Email</label>

          <input
            type="email"
            className="
            border
            p-2
            rounded
            w-full"
            {...register(
              "email",
              {
                required:
                "Email Required"
              }
            )}
          />

        </div>

        <div className="mb-4">

          <label>Password</label>

          <input
            type="password"
            className="
            border
            p-2
            rounded
            w-full"
            {...register(
              "password",
              {
                required:
                "Password Required",
                minLength:8
              }
            )}
          />

        </div>

        <button
          disabled={loading}
          className="
          bg-green-600
          text-white
          w-full
          p-2
          rounded"
        >
          {
            loading
            ? "Creating..."
            : "Register"
          }
        </button>

      </form>

      <div
        className="
        text-center
        mt-4"
      >

        <Link
          to="/login"
          className="
          text-blue-600"
        >
          Already have account?
        </Link>

      </div>

    </AuthLayout>

  );
}

export default Register;