"use client";
import React, { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  CalendarDays, 
  LogOut,
  ChevronRight,
  Menu,
  FileText,
  Gamepad2,
  Loader2
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

const MENU_ITEMS = [
  { id: "dashboard", href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "cms", href: "/admin/cms", label: "Page Content (CMS)", icon: FileText },
  { id: "games", href: "/admin/games", label: "Games & Sessions", icon: Gamepad2 },
  { id: "bookings", href: "/admin/bookings", label: "Bookings", icon: CalendarDays },
  { id: "users", href: "/admin/users", label: "Users", icon: Users },
  { id: "availability", href: "/admin/availability", label: "Availability", icon: CalendarDays },
  { id: "settings", href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, token, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!user || (user.role !== 'admin' && user.role !== 'ADMIN')) {
      router.push('/login');
    }
  }, [user, router]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const getActiveTabLabel = () => {
    const activeItem = MENU_ITEMS.find(item => pathname?.startsWith(item.href));
    return activeItem ? activeItem.label : "Dashboard";
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center font-sans">
        <Loader2 className="w-8 h-8 animate-spin text-[#071F1B]" />
      </div>
    );
  }

  if (!user || (user.role !== 'admin' && user.role !== 'ADMIN')) {
    return null;
  }

  const isEditingCms = pathname ? /^\/admin\/cms\/[^\/]+$/.test(pathname) : false;

  if (isEditingCms) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex flex-col font-sans">
        <Suspense fallback={
          <div className="flex items-center justify-center h-screen w-screen">
            <Loader2 className="w-8 h-8 animate-spin text-[#D4AF6A]" />
          </div>
        }>
          {children}
        </Suspense>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F5EF] flex font-sans">
      {/* Sidebar */}
      <motion.aside
        initial={{ width: 260 }}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="bg-[#071F1B] text-white flex flex-col transition-all duration-300 relative z-20 shrink-0"
      >
        {/* Logo area */}
        <div className="h-16 flex items-center px-4 border-b border-white/10 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 mx-auto lg:mx-0">
            <span className="font-serif text-xl text-[#D4AF6A] leading-none">中</span>
          </div>
          {isSidebarOpen && (
            <span className="font-serif text-lg font-bold text-[#E6CFA0] ml-3 whitespace-nowrap overflow-hidden">
              Mahjong Admin
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto overflow-x-hidden">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            // Exact match for dashboard to prevent matching everything, startsWith for others if needed
            const isActive = item.href === "/admin/dashboard" 
                ? pathname === "/admin/dashboard"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`w-full flex items-center px-3 py-3 rounded-xl transition-all duration-200 group relative
                  ${isActive 
                    ? "bg-[#D4AF6A] text-[#071F1B] shadow-lg shadow-[#D4AF6A]/20" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
              >
                <Icon className={`w-5 h-5 shrink-0 mx-auto lg:mx-0 ${isActive ? "text-[#071F1B]" : "text-white/60 group-hover:text-[#D4AF6A]"}`} />
                {isSidebarOpen && (
                  <span className="ml-3 font-medium whitespace-nowrap">{item.label}</span>
                )}
                {isActive && isSidebarOpen && (
                  <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-white/10 shrink-0">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-3 py-3 rounded-xl text-white/60 hover:text-[#EF4444] hover:bg-red-500/10 transition-colors group"
          >
            <LogOut className="w-5 h-5 shrink-0 mx-auto lg:mx-0 group-hover:text-[#EF4444]" />
            {isSidebarOpen && <span className="ml-3 font-medium whitespace-nowrap">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Wrapper */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-stone-200 flex items-center justify-between px-6 shrink-0 z-10 relative">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 -ml-2 rounded-xl text-stone-500 hover:bg-stone-100 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-serif text-xl font-bold text-stone-800">
              {getActiveTabLabel()}
            </h1>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto">
          <Suspense fallback={
            <div className="flex items-center justify-center h-full">
              <Loader2 className="w-8 h-8 animate-spin text-[#D4AF6A]" />
            </div>
          }>
            {children}
          </Suspense>
        </div>
      </main>
    </div>
  );
}
