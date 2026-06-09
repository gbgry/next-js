import LoginForm from "@/components/auth/LoginForm";
import AuthProvider from "@/components/lib/provider/AuthProvider";
import Header from "@/header/Header";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login Page || Ecom - A complete ecommerce solution",
  description: "You can access your dashboard from here",
};

export default function LoginPage() {
  return (
    <>
      <section className="flex flex-col gap-5 max-w-5xl mx-auto my-10 bg-white p-5 shadow-lg rounded-md">
        <AuthProvider>
          <LoginForm/>
        </AuthProvider>
        
      </section>
    </>
  );
}
