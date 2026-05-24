import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getTierColor = (tier: string) => {
  switch (tier) {
    case "Gold":
      return "bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400";
    case "Silver":
      return "bg-slate-100 text-slate-700 hover:bg-slate-100 dark:bg-slate-900/30 dark:text-slate-400";
    case "Bronze":
      return "bg-orange-100 text-orange-700 hover:bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400";
    default:
      return "";
  }
};

export function getRoleColor(role: string) {
  if (role === "admin") {
    return "bg-red-500 text-white font-bold";
  } else {
    return "bg-blue-500 text-white font-bold";
  }
}
