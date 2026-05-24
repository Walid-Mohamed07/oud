import { create } from "zustand";
import { loginApi, signupApi, socialLoginApi } from "@/lib/api";

interface User {
  name?: string;
  email: string;
  token: string;
}

interface AuthState {
  user: User | null;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  signup: (credentials: { name: string; email: string; password: string; phone: string; country: string }) => Promise<void>;
  socialLogin: (provider: "google" | "facebook") => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  login: async (credentials) => {
    const user = await loginApi(credentials.email, credentials.password);
    set({ user });
  },
  signup: async (credentials) => {
    const user = await signupApi(
      credentials.name,
      credentials.email,
      credentials.password,
      credentials.phone,
      credentials.country
    );
    set({ user });
  },
  socialLogin: async (provider) => {
    const user = await socialLoginApi(provider);
    set({ user });
  },
  logout: () => set({ user: null }),
}));
