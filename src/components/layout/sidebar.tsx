"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DASHBOARD_SIDEBAR_PATHS } from "@/utils/constants/paths";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/language-provider";

export function Sidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <aside className="hidden border-r bg-muted/40 md:block w-64 shrink-0 rtl:border-r-0 rtl:border-l">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 font-semibold"
          >
            <span className="text-xl font-bold text-primary">
              Oud Dashboard
            </span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {DASHBOARD_SIDEBAR_PATHS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                  pathname === item.href
                    ? "bg-muted text-primary"
                    : "text-muted-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.isHardcoded ? item.label : t(item.labelKey)}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
