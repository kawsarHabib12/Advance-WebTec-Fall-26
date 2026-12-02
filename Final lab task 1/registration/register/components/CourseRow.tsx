import { Course, MAX_SEATS } from "../../data";

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

export function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <tr className="hover:bg-slate-50/80">
      <td className="whitespace-nowrap px-4 py-3.5 font-mono font-semibold text-slate-900">
        {course.code}
      </td>
      <td className="px-4 py-3.5 font-medium text-slate-900">{course.name}</td>
      <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">{course.credits}</td>
      <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
        {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 font-mono text-slate-700">
        {course.enrolled} / {MAX_SEATS}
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
      <td className="whitespace-nowrap px-4 py-3.5 text-right">
        <button
          type="button"
          onClick={() => onTake(course.code)}
          className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
            isFull
              ? "border border-slate-300 bg-slate-100 text-slate-600 hover:bg-slate-200"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          Take
        </button>
      </td>
    </tr>
  );
}
