
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  CheckSquare,
  Timer,
  BookOpen,
  BarChart3,
  Settings,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Study Planner", href: "/study-planner", icon: CalendarDays },
  { name: "My Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Focus Timer", href: "/focus", icon: Timer },
  { name: "My Notes", href: "/notes", icon: BookOpen },
  { name: "Study Progress", href: "/progress", icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
  const openSidebar = () => setIsOpen(true);

  window.addEventListener("open-ufm-sidebar", openSidebar);

  return () => {
    window.removeEventListener("open-ufm-sidebar", openSidebar);
  };
}, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  function handleLogout() {
    localStorage.removeItem("ufm_user");
    router.replace("/login");
  }

  return (
    <>
      {/* MOBILE HAMBURGER */}
      {pathname !== "/dashboard" && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed right-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAE2DC] bg-white text-[#705C55] shadow-sm md:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      )}


      {/* MOBILE OVERLAY */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
        />
      )}

      {/* SIDEBAR */}
     <aside
  className={`
    fixed inset-y-0 right-0 z-50 flex min-h-screen w-[250px]
    shrink-0 flex-col border-l border-[#EAE2DC]
    bg-[#FFFDFA] px-6 py-8 shadow-sm
    transition-transform duration-300
    md:sticky md:left-0 md:right-auto md:top-0
    md:z-30 md:min-h-screen md:w-[220px]
    md:translate-x-0 md:border-l-0 md:border-r
    md:shadow-none lg:w-[250px]
    ${isOpen ? "translate-x-0" : "translate-x-full"}
  `}
>
        {/* MOBILE CLOSE BUTTON */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 rounded-lg p-2 text-[#887E79] hover:bg-[#F6F0EC] md:hidden"
          aria-label="Close menu"
        >
          <X size={20} />
        </button>

        {/* BRAND */}
        <div className="mb-12 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E8D9D5] font-serif text-base font-semibold tracking-tight text-[#705C55]">
            UFM
          </div>

          <div>
            <h1 className="font-serif text-[16px] font-semibold tracking-wide text-[#514A48]">
              UrFocusMate
            </h1>
            <p className="text-[10px] tracking-wide text-[#A69B95]">
              Your study companion
            </p>
          </div>
        </div>

        {/* NAVIGATION */}
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[2px] text-[#B6AAA4]">
          Menu
        </p>

        <nav className="flex flex-col gap-1.5">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                  active
                    ? "bg-[#EDE0DD] font-semibold text-[#966D69]"
                    : "text-[#887E79] hover:bg-[#F6F0EC]"
                }`}
              >
                <Icon size={18} strokeWidth={1.8} />
                {item.name}
              </Link>
              
            );
          })}
        </nav>

        {/* REMINDER */}
        <div className="mt-auto rounded-2xl bg-[#F2E9E4] p-4">
          <div className="mb-2 text-2xl">🌷</div>

          <p className="text-sm font-semibold text-[#705C55]">
            Little reminder
          </p>

          <p className="mt-1 text-xs leading-5 text-[#887E79]">
            Small progress is still progress. Keep going!
          </p>
        </div>

        {/* SETTINGS */}
        <Link
          href="/settings"
          onClick={() => setIsOpen(false)}
          className={`mt-5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
            pathname === "/settings"
              ? "bg-[#EDE0DD] text-[#966D69]"
              : "text-[#887E79] hover:bg-[#F6F0EC]"
          }`}
        >
          <Settings size={18} />
          Settings
        </Link>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#887E79] transition-colors hover:bg-[#F6F0EC]"
        >
          <span className="text-lg">↪</span>
          Logout
        </button>
      </aside>
    </>
  );
}
