"use client";

import type React from "react";
import { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";
type Direction = "ltr" | "rtl";

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

// Simple dictionary for MVP
const translations: Record<Language, Record<string, string>> = {
  en: {
    dashboard: "Dashboard",
    products: "Products",
    orders: "Orders",
    users: "Users",
    inventory: "Inventory",
    discounts: "Discounts",
    loyalty: "Loyalty & Gifts",
    reports: "Reports",
    settings: "Settings",
    search: "Search...",
    total_revenue: "Total Revenue",
    active_now: "Active Now",
    recent_orders: "Recent Orders",
    overview: "Overview",
    logout: "Logout",
    my_account: "My Account",
  },
  ar: {
    dashboard: "لوحة التحكم",
    products: "المنتجات",
    orders: "الطلبات",
    users: "المستخدمين",
    inventory: "المخزون",
    discounts: "الخصومات",
    loyalty: "الولاء والهدايا",
    reports: "التقارير",
    settings: "الإعدادات",
    search: "بحث...",
    total_revenue: "إجمالي الإيرادات",
    active_now: "نشط الآن",
    recent_orders: "الطلبات الأخيرة",
    overview: "نظرة عامة",
    logout: "تسجيل خروج",
    my_account: "حسابي",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [direction, setDirection] = useState<Direction>("ltr");

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language;
    if (savedLang) {
      setLanguage(savedLang);
      setDirection(savedLang === "ar" ? "rtl" : "ltr");
      document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = savedLang;
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    const dir = lang === "ar" ? "rtl" : "ltr";
    setDirection(dir);
    localStorage.setItem("language", lang);
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{ language, direction, setLanguage: handleSetLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
};
