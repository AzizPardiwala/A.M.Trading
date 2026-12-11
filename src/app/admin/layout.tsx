"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  Image as ImageIcon,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { AuthProvider, useAuth } from "@/lib/auth-context";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Categories", href: "/admin/categories", icon: Tags },
  { name: "Brands", href: "/admin/brands", icon: ImageIcon },
  { name: "Users", href: "/admin/users", icon: Users },
];

function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isLogin = pathname === "/admin/login";

  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (isLogin) return;
    if (loading) return;
    if (!user) router.replace("/admin/login");
  }, [isLogin, router, user, loading]);

  const handleLogout = async () => {
    await logout();
    router.replace("/admin/login");
  };

  // Login route renders bare (no admin chrome).
  if (isLogin) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background flex">
      <div
        className={`fixed inset-0 z-40 bg-black/50 lg:hidden ${sidebarOpen ? "" : "hidden"}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface-elevated border-r border-border-light flex flex-col transform transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        aria-label="Admin sidebar"
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-border-light">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-heading-2 font-semibold"
            aria-label="A.M. Trading admin home"
          >
            <span className="text-primary">A.M.</span>
            <span className="text-text-primary">Trading</span>
          </Link>
          <button
            className="lg:hidden p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto" aria-label="Admin navigation">
          {navigation.map((item) => {
            const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  active ? "bg-primary/10 text-primary" : "text-text-secondary hover:text-primary hover:bg-surface"
                }`}
                aria-current={active ? "page" : undefined}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <span className="text-body font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border-light">
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-body-sm font-medium text-text-primary truncate">Admin</p>
              <p className="text-xs text-text-muted truncate">Signed in</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-text-muted hover:text-error hover:bg-error/10"
              aria-label="Log out"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-border-light">
          <div className="flex items-center justify-between h-16 px-6 lg:px-8">
            <button
              className="lg:hidden p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu className="h-6 w-6" />
            </button>
            <button
              onClick={handleLogout}
              className="ml-auto flex items-center gap-2 px-4 py-2 border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary/5"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </AuthProvider>
  );
}