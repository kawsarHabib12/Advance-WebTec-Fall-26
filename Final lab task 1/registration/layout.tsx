import Link from "next/link";
import type { ReactNode } from "react";
import { NavBar } from "./NavBar";

export default function RegistrationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white shadow-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/registration"
            className="text-lg font-bold tracking-tight text-blue-700 hover:text-blue-800"
          >
            AIUB Course Registration
          </Link>
          <NavBar />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
