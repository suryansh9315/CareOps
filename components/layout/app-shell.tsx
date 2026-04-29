"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Activity, BarChart3, Bell, LogOut, Menu, PanelLeftClose, Settings, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { logoutUser } from "@/lib/auth";
import { useAuthStore } from "@/store/auth-store";
import { useUiStore } from "@/store/ui-store";
import { requestNotificationPermission, simulateCriticalAlert } from "@/components/notifications/notification-service";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Activity },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/patients", label: "Patients", icon: UsersRound },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { sidebarOpen, setSidebarOpen, toggleSidebar } = useUiStore();

  async function handleLogout() {
    await logoutUser();
    router.replace("/login");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white px-4 py-4 transition-transform lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-2">
            <Link href="/dashboard" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-sm font-semibold text-white">C</span>
              <span>
                <span className="block text-sm font-semibold text-slate-950">CareOps</span>
                <span className="block text-xs text-slate-500">Healthcare operations</span>
              </span>
            </Link>
            <button className="rounded-md p-2 text-slate-500 hover:bg-slate-100 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close navigation">
              <PanelLeftClose className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-8 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition",
                    active ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Today</p>
            <p className="mt-2 text-sm font-semibold text-slate-950">4 high-priority alerts</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Review open care tasks before clinic close.</p>
          </div>
        </div>
      </aside>

      {sidebarOpen ? <button className="fixed inset-0 z-30 bg-slate-950/20 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close navigation overlay" /> : null}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={toggleSidebar} aria-label="Open navigation">
                <Menu className="h-5 w-5" />
              </button>
              <h1 className="text-lg font-semibold text-slate-950 sm:text-xl">{title}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="rounded-md p-2 text-slate-600 hover:bg-slate-100"
                onClick={() => void requestNotificationPermission()}
                aria-label="Enable notifications"
                title="Enable notifications"
              >
                <Bell className="h-5 w-5" />
              </button>
              <Button variant="secondary" className="hidden sm:inline-flex" onClick={() => void simulateCriticalAlert()}>
                Simulate Alert
              </Button>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-medium text-slate-950">{user?.email ?? "Demo reviewer"}</p>
                <p className="text-xs text-slate-500">Care coordinator</p>
              </div>
              <button className="rounded-md p-2 text-slate-600 hover:bg-slate-100" onClick={handleLogout} aria-label="Log out" title="Log out">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
