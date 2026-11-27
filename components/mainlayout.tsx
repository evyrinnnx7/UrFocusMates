"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const showSidebar =
    pathname !== "/login" &&
    pathname !== "/" &&
    pathname !== "/signup";

  if (!showSidebar) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex bg-[#F7F3EE]">
      <Sidebar />

      <main className="min-w-0 flex-1">
        {children}
      </main>
    </div>
  );
}