import { useForm } from "react-hook-form";

interface ILogin {
  username: string;
  password: string;
}

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILogin>();

  const onSubmit = (data: ILogin) => {
    console.log("LOGIN DATA:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">

      {/* USERNAME */}
      <input
        placeholder="username"
        {...register("username", {
          required: "Username is required", // ✅ validation added
        })}
        className={`border p-2 ${
          errors.username ? "border-red-500" : "border-gray-300"
        }`} // ✅ red border when error
      />

      <p className="text-red-500 text-sm">
        {errors.username?.message}
      </p>

      {/* PASSWORD */}
      <input
        type="password"
        placeholder="password"
        {...register("password", {
          required: "Password is required", // ✅ validation added
        })}
        className={`border p-2 ${
          errors.password ? "border-red-500" : "border-gray-300"
        }`} // ✅ red border when error
      />

      <p className="text-red-500 text-sm">
        {errors.password?.message}
      </p>

      {/* SUBMIT BUTTON */}
      <button type="submit" className="bg-blue-500 text-white p-2">
        Login
      </button>

    </form>
  );
}