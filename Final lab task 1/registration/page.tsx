import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

const registrationRules = [
  "No duplicate: You cannot register for a course you have already taken.",
  "Prerequisite: You must have completed all required prerequisite courses.",
  `Seat limit: The course must have an available seat (maximum ${MAX_SEATS} students).`,
  `Credit limit: Your total registered credits must stay at or below ${MAX_CREDITS} credits.`,
];

export default function RegistrationHomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
          Student Portal
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
          Welcome, {student.name}
        </h1>
        <p className="mt-2 text-slate-600">
          Review your academic profile and the registration rules before selecting courses for this semester.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Student Name
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{student.name}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Student ID
            </p>
            <p className="mt-1 font-mono text-lg font-semibold text-slate-900">{student.id}</p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Completed Courses ({student.completed.length})
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {student.completed.map((code) => (
              <span
                key={code}
                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-sm font-medium text-emerald-800"
              >
                {code}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">Registration Rules</h2>
        <p className="mt-1 text-sm text-slate-600">
          Every course selection is validated against these four rules in order:
        </p>
        <ol className="mt-4 space-y-3">
          {registrationRules.map((rule, index) => (
            <li
              key={rule}
              className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3.5"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                {index + 1}
              </span>
              <span className="text-sm text-slate-700">{rule}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/registration/register"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
          >
            Start Registration
          </Link>
          <Link
            href="/registration/courses"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Browse Offered Courses
          </Link>
        </div>
      </section>
    </div>
  );
}
