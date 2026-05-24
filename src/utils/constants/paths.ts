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
} from "lucide-react";

export const DASHBOARD_SIDEBAR_PATHS = [
  { icon: LayoutDashboard, labelKey: "dashboard", href: "/dashboard" },
  { icon: ShoppingBag, labelKey: "products", href: "/dashboard/products" },
  { icon: ShoppingCart, labelKey: "orders", href: "/dashboard/orders" },
  { icon: Users, labelKey: "users", href: "/dashboard/users" },
  { icon: Package, labelKey: "inventory", href: "/dashboard/inventory" },
  {
    icon: Percent,
    labelKey: "discounts",
    href: "/dashboard/discounts",
    isHardcoded: true,
    label: "Discounts",
  },
  {
    icon: Gift,
    labelKey: "loyalty",
    href: "/dashboard/loyalty",
    isHardcoded: true,
    label: "Loyalty & Gifts",
  },
  { icon: BarChart3, labelKey: "reports", href: "/dashboard/reports" },
  { icon: Settings, labelKey: "settings", href: "/dashboard/settings" },
];
