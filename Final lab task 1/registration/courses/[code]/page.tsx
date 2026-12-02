import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

export const instant = false;

async function CourseDetailContent({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);
  if (!course) notFound();

  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;
  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );
  const isEligible = !missingPrereq;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/registration/courses"
          className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
        >
          ← Back to Offered Courses
        </Link>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="font-mono text-sm font-semibold text-blue-700">
              {course.code}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              {course.name}
            </h1>
          </div>
          {isFull ? (
            <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
              FULL
            </span>
          ) : (
            <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              {seatsLeft} seats left
            </span>
          )}
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Course Code
            </dt>
            <dd className="mt-1 font-mono text-base font-semibold text-slate-900">
              {course.code}
            </dd>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Credits
            </dt>
            <dd className="mt-1 text-base font-semibold text-slate-900">
              {course.credits}
            </dd>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Prerequisite
            </dt>
            <dd className="mt-1 text-base font-semibold text-slate-900">
              {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
            </dd>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Seats
            </dt>
            <dd className="mt-1 font-mono text-base font-semibold text-slate-900">
              {course.enrolled} / {MAX_SEATS}
            </dd>
          </div>
        </dl>

        <div className="mt-6 rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Eligibility for {student.name} ({student.id})
          </p>
          {isEligible ? (
            <p className="mt-1.5 text-base font-semibold text-emerald-700">
              Eligible
            </p>
          ) : (
            <p className="mt-1.5 text-base font-semibold text-red-700">
              Not eligible: missing {missingPrereq}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/registration/courses"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Back to Courses
          </Link>
          <Link
            href="/registration/register"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Go to Register
          </Link>
        </div>
      </section>
    </div>
  );
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <CourseDetailContent params={params} />
  );
}
