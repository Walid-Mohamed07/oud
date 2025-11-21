"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/components/providers/language-provider"
import {
  LayoutDashboard,
  ShoppingBag,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Gift,
  Percent,
  Package,
} from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()
  const { t } = useLanguage()

  const sidebarItems = [
    { icon: LayoutDashboard, label: t("dashboard"), href: "/" },
    { icon: ShoppingBag, label: t("products"), href: "/products" },
    { icon: ShoppingCart, label: t("orders"), href: "/orders" },
    { icon: Users, label: t("customers"), href: "/customers" },
    { icon: Package, label: t("inventory"), href: "/inventory" },
    { icon: Percent, label: "Discounts", href: "/discounts" },
    { icon: Gift, label: "Loyalty & Gifts", href: "/loyalty" },
    { icon: BarChart3, label: t("reports"), href: "/reports" },
    { icon: Settings, label: t("settings"), href: "/settings" },
  ]

  return (
    <aside className="hidden border-r bg-muted/40 md:block w-64 shrink-0 rtl:border-r-0 rtl:border-l">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="text-xl font-bold text-primary">Oud Dashboard</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {sidebarItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                  pathname === item.href ? "bg-muted text-primary" : "text-muted-foreground",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  )
}
