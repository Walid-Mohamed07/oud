"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthHeader() {
  const router = useRouter();
  const { user, logout, setUser } = useAuthStore();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    // if (storedUser) {
    //   setUser(JSON.parse(storedUser));
    // } else if (!user) {
    //   router.push("/login");
    // }
  }, [user, router, setUser]);

  const handleLogout = () => {
    // logout();
    // localStorage.removeItem("user");
    // router.push("/login");
  };

  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-md">
      <div>
        <h1 className="text-xl font-bold">Oud</h1>
      </div>
      <div className="flex items-center gap-4">
        {user && <p className="text-sm">{user.email}</p>}
        <Button onClick={handleLogout}>Logout</Button>
      </div>
    </header>
  );
}
