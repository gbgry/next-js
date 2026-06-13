"use client";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { type CredentialType, LoginDTO } from "../lib/types/AuthType";
import AuthContext from "../lib/context/AuthContext";
import { useContext } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CredentialType>({
    defaultValues: { username: "", password: "" },
    resolver: zodResolver(LoginDTO),
  });

  const {login} = useContext(AuthContext)


  const submitEvent = async(data: CredentialType) => {
   const loggedInUser = await login(data)
   console.log({loggedInUser})

  };
  return (
    <>
      <form
        onSubmit={handleSubmit(submitEvent)}
        className="w-full flex flex-col gap-5 p-5"
      >
        <div className="flex flex-col">
          <h1 className="text-4xl font-semibold text-indigo-900">Sign In!</h1>
          <p className="italic text-sm text-amber-800">
            Sign in your account with your registered email and password
          </p>
        </div>

        <div className="flex items-center">
          <label htmlFor="username" className="w-1/3 font-semibold text-lg">
            Username or email
          </label>
          <div className="w-2/3">
            <Controller
              control={control}
              name="username"
              render={({ field }) => {
                return (
                  <>
                    <input
                      type="text"
                      {...field}
                      className="w-full p-2 border border-gray-400 rounded-md bg-gray-50 shadow"
                    />
                    <span className="text-sm text-red-700 italic">
                      {errors?.username?.message}
                    </span>
                  </>
                );
              }}
            />
          </div>
        </div>

        <div className="flex items-center">
          <label htmlFor="password" className="w-1/3 font-semibold text-lg">
            Password:
          </label>
          <div className="w-2/3">
            <Controller
              control={control}
              name="password"
              render={({ field }) => {
                return (
                  <>
                    <input
                      type="password"
                      {...field}
                      className="w-full p-2 border border-gray-400 rounded-md bg-gray-50 shadow"
                    />
                    <span className="text-sm text-red-700 italic">
                      {errors?.password?.message}
                    </span>
                  </>
                );
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-end">
          <Link
            className="text-sm italic text-teal-900 underline hover:text-teal-700 transition duration-300"
            href={"/forget-password"}
          >
            Forget Password?
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button className="font-semibold text-lg cursor-pointer hover:underline transition hover:scale-102 duration-500 bg-red-800 p-2 w-full flex rounded-md items-center justify-center text-white hover:bg-red-700">
            Cancel
          </button>
          <button className="font-semibold text-lg cursor-pointer hover:underline transition hover:scale-102 duration-500 bg-teal-800 p-2 w-full flex rounded-md items-center justify-center text-white hover:bg-teal-700">
            Login
          </button>
        </div>
      </form>

      <div className="flex w-full items-center justify-center">
        <span>OR</span>
      </div>
      <div className="flex w-full">
        <Link
          className="w-full flex items-center justify-center rounded-full p-2 border border-teal-800 text-lg font-medium hover:underline hover:border-teal-700 hover:scale-103 transition duration-500 text-teal-900"
          href={"/register"}
        >
          Don't have account?
        </Link>
      </div>
    </>
  );
}
