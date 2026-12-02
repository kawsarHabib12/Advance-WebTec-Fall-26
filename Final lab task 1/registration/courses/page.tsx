import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function OfferedCoursesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Offered Courses</h1>
        <p className="mt-1 text-sm text-slate-600">
          Showing all {initialCourses.length} courses offered this semester. Click a course code to view full details and eligibility.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3.5">Code</th>
                <th className="px-4 py-3.5">Course Name</th>
                <th className="px-4 py-3.5">Credits</th>
                <th className="px-4 py-3.5">Prerequisite</th>
                <th className="px-4 py-3.5">Seats</th>
                <th className="px-4 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {initialCourses.map((c) => {
                const isFull = c.enrolled >= MAX_SEATS;
                const seatsLeft = MAX_SEATS - c.enrolled;

                return (
                  <tr key={c.code} className="hover:bg-slate-50/80">
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono font-semibold">
                      <Link
                        href={`/registration/courses/${c.code.replace(" ", "-")}`}
                        className="text-blue-600 underline-offset-4 hover:text-blue-800 hover:underline"
                      >
                        {c.code}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-slate-900">{c.name}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">{c.credits}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                      {c.prereq.length > 0 ? c.prereq.join(", ") : "None"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-slate-700">
                      {c.enrolled} / {MAX_SEATS}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      {isFull ? (
                        <span className="inline-flex rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                          FULL
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          {seatsLeft} seats left
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
