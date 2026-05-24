import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Providers from "../providers";
// import "antd/dist/reset.css";
import "../styles/globals.css";
import { LanguageProvider } from "@/components/providers/language-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Oud Dashboard",
  description: "Admin Dashboard for Oud Perfumes",
  icons: {
    // icon: [
    //   {
    //     url: "/oud-logo.jpg",
    //     media: "(prefers-color-scheme: light)",
    //   },
    //   {
    //     url: "/oud-logo.jpg",
    //     media: "(prefers-color-scheme: dark)",
    //   },
    //   {
    //     url: "/oud-logo.jpg",
    //     type: "image/jpg",
    //   },
    // ],
    icon: "/oud-logo.jpg",
    shortcut: "/oud-logo.jpg", // For older browsers
    apple: "/oud-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <ThemeProvider>
            <LanguageProvider>{children}</LanguageProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
