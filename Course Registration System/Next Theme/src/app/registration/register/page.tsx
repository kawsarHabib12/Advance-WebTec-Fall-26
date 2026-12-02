"use client";

import { useState } from "react";
import {
  Course,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  student,
} from "../data";
import { CourseRow } from "./components/CourseRow";
import { MessageBox, RegistrationMessage } from "./components/MessageBox";
import { RegisteredList } from "./components/RegisteredList";

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<RegistrationMessage | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // 1. Duplicate check
    if (registered.some((c) => c.code === code)) {
      setMessage({ type: "error", text: `You have already taken ${code}.` });
      return;
    }

    // 2. Prerequisite check
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        type: "error",
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
      });
      return;
    }

    // 3. Seat limit check
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        type: "error",
        text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
      });
      return;
    }

    // 4. Credit limit check
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        type: "error",
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
      });
      return;
    }

    setRegistered([...registered, { ...course, enrolled: course.enrolled + 1 }]);
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    );
    setMessage({
      type: "success",
      text: `${code} registered successfully.`,
    });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c
      )
    );
    setMessage({ type: "success", text: `${code} dropped.` });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Course Registration
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Student: <span className="font-semibold text-slate-800">{student.name}</span> ({student.id}) · Completed:{" "}
            <span className="font-mono text-slate-800">{student.completed.join(", ")}</span>
          </p>
        </div>
      </div>

      <MessageBox message={message} />

      <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs lg:col-span-2">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3.5">Code</th>
                  <th className="px-4 py-3.5">Course Name</th>
                  <th className="px-4 py-3.5">Cr</th>
                  <th className="px-4 py-3.5">Prereq</th>
                  <th className="px-4 py-3.5">Seats</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {courses.map((course) => (
                  <CourseRow
                    key={course.code}
                    course={course}
                    onTake={handleTake}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <RegisteredList
          registered={registered}
          totalCredits={totalCredits}
          onDrop={handleDrop}
        />
      </div>
    </div>
  );
}
