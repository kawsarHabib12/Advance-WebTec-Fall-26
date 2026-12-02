"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/registration", exact: true },
  { label: "Courses", href: "/registration/courses", exact: false },
  { label: "Register", href: "/registration/register", exact: false },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Registration Navigation" className="flex items-center gap-2 sm:gap-3">
      {navItems.map((item) => {
        const isActive = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-md px-3.5 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-blue-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:text-blue-700"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
