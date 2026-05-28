export default function LoginForm() {
  return (
    <>
      <form action="" className="w-full flex flex-col gap-5 p-5">
        <div className="flex flex-col">
          <h1 className="text-4xl font-semibold text-indigo-900">Sign In!</h1>
          <p className="italic text-sm text-amber-800">
            Sign in your account with your registered email and password
          </p>
        </div>
      </form>
    </>
  );
}
