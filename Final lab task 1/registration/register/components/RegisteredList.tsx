import { Course, MAX_CREDITS } from "../../data";

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

export function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: RegisteredListProps) {
  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-lg font-bold text-slate-900">Registered Courses</h2>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {registered.length} selected
        </span>
      </div>

      <p className="mt-3 text-sm font-semibold text-slate-800">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>

      {registered.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-500">
          No courses registered yet.
        </p>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {registered.map((c) => (
            <li
              key={c.code}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3"
            >
              <div className="min-w-0">
                <p className="font-mono text-sm font-semibold text-slate-900">
                  {c.code}
                </p>
                <p className="truncate text-xs text-slate-600">
                  {c.name} ({c.credits} cr)
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDrop(c.code)}
                className="shrink-0 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-100"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
