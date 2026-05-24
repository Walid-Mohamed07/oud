"use client";
import dynamic from "next/dynamic";

const AuthForm = dynamic(() => import("@/components/auth/auth-form"), { ssr: false });

export default function SignupPage() {
  return (
    <div className="h-screen flex items-center justify-center">
      <AuthForm type="signup" />
    </div>
  );
}
