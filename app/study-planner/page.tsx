
"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock3,
  CalendarDays,
  X,
} from "lucide-react";

type Schedule = {
  id: number;
  subject: string;
  date: string;
  time: string;
  duration: string;
  color: string;
};

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const colors = ["#D9B7AC", "#B9B8CE", "#AFC6B5", "#E5C99D"];

function getMonday(date: Date) {
  const result = new Date(date);
  const day = result.getDay();
  result.setDate(result.getDate() - (day === 0 ? 6 : day - 1));
  result.setHours(0, 0, 0, 0);
  return result;
}

function formatDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function StudyPlannerPage() {
  const [weekStart, setWeekStart] = useState<Date | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [subject, setSubject] = useState("");
  const [time, setTime] = useState("09:00");
  const [duration, setDuration] = useState("60 minutes");
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  useEffect(() => {
    const today = new Date();
    setWeekStart(getMonday(today));
    setSelectedDate(formatDate(today));
  }, []);

  if (!weekStart || !selectedDate) {
    return <div className="min-h-screen bg-[#F7F3EE]" />;
  }

  const weekDates = weekDays.map((_, index) => {
    const date = new Date(weekStart);
    date.setDate(date.getDate() + index);
    return date;
  });

  const selectedSchedules = schedules
    .filter((item) => item.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  const monthLabel = weekStart.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function changeWeek(direction: number) {
  if (!weekStart) return;
  const next = new Date(weekStart);
    next.setDate(next.getDate() + direction * 7);
    setWeekStart(next);
  }

  function addSchedule(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!subject.trim() || !time) return;

    setSchedules((prev) => [
      ...prev,
      {
        id: Date.now(),
        subject: subject.trim(),
        date: selectedDate,
        time,
        duration,
        color: colors[prev.length % colors.length],
      },
    ]);

    setSubject("");
    setTime("09:00");
    setDuration("60 minutes");
    setShowForm(false);
  }

  function deleteSchedule(id: number) {
    setSchedules((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#F7F3EE] px-6 py-8 md:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm text-[#A98079]">
            Make time for what matters ✦
          </p>
          <h1 className="text-3xl font-bold text-[#514A48]">
            Study Planner
          </h1>
          <p className="mt-2 text-sm text-[#968B85]">
            Plan your week and organize your study sessions.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-xl bg-[#A98079] px-5 py-3 text-sm font-semibold text-white hover:bg-[#966D69]"
        >
          <Plus size={17} />
          Add Schedule
        </button>
      </div>

      <section className="mb-6 rounded-2xl border border-[#EAE2DC] bg-[#FFFDFA] p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#514A48]">
              {monthLabel}
            </h2>
            <p className="mt-1 text-xs text-[#A69B95]">
              Weekly study calendar
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => changeWeek(-1)}
              aria-label="Previous week"
              className="rounded-lg border border-[#EAE2DC] p-2 text-[#887E79] hover:bg-[#F7F3EE]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => {
                const today = new Date();
                setWeekStart(getMonday(today));
                setSelectedDate(formatDate(today));
              }}
              className="rounded-lg border border-[#EAE2DC] px-3 text-xs font-medium text-[#887E79] hover:bg-[#F7F3EE]"
            >
              Today
            </button>
            <button
              onClick={() => changeWeek(1)}
              aria-label="Next week"
              className="rounded-lg border border-[#EAE2DC] p-2 text-[#887E79] hover:bg-[#F7F3EE]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {weekDates.map((date, index) => {
            const dateString = formatDate(date);
            const active = selectedDate === dateString;
            const hasSchedule = schedules.some(
              (item) => item.date === dateString
            );

            return (
              <button
                key={dateString}
                onClick={() => setSelectedDate(dateString)}
                className={`flex flex-col items-center gap-2 rounded-xl py-4 transition ${
                  active
                    ? "bg-[#A98079] text-white"
                    : "text-[#887E79] hover:bg-[#F4EAE5]"
                }`}
              >
                <span className="text-xs">{weekDays[index]}</span>
                <span className="text-lg font-bold">{date.getDate()}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    hasSchedule
                      ? active
                        ? "bg-white"
                        : "bg-[#A98079]"
                      : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-[#EAE2DC] bg-[#FFFDFA] p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#514A48]">
              Daily Schedule
            </h2>
            <p className="mt-1 text-xs text-[#A69B95]">
              {new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
                "en-US",
                {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )}
            </p>
          </div>
          <span className="rounded-lg bg-[#F2E9E4] px-3 py-2 text-xs text-[#966D69]">
            {selectedSchedules.length} sessions
          </span>
        </div>

        {selectedSchedules.length === 0 ? (
          <div className="py-14 text-center">
            <CalendarDays
              size={36}
              className="mx-auto mb-3 text-[#C6B5AE]"
            />
            <p className="font-semibold text-[#705C55]">
              No study sessions planned
            </p>
            <p className="mt-1 text-sm text-[#A69B95]">
              Your day is free! Add a session to get started.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-5 text-sm font-semibold text-[#A98079] hover:underline"
            >
              + Create a schedule
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {selectedSchedules.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-xl border border-[#F0E8E3] p-4"
              >
                <div
                  className="h-12 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-[#514A48]">
                    {item.subject}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#968B85]">
                    <Clock3 size={13} />
                    {item.time} · {item.duration}
                  </p>
                </div>
                <button
                  onClick={() => deleteSchedule(item.id)}
                  aria-label={`Delete ${item.subject}`}
                  className="rounded-lg p-2 text-[#A98079] hover:bg-[#F7EDEA]"
                >
                  <X size={17} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
          <div className="w-full max-w-md rounded-2xl bg-[#FFFDFA] p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#514A48]">
                  New Study Session
                </h2>
                <p className="mt-1 text-xs text-[#A69B95]">
                  Add a session to your calendar.
                </p>
              </div>
              <button
                onClick={() => setShowForm(false)}
                aria-label="Close form"
                className="rounded-lg p-2 text-[#887E79] hover:bg-[#F7F3EE]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={addSchedule} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-[#705C55]">
                  Subject
                </label>
                <input
                  autoFocus
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Web Programming"
                  className="w-full rounded-xl border border-[#EAE2DC] px-4 py-3 text-sm text-[#514A48] outline-none focus:border-[#A98079]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#705C55]">
                  Study date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE2DC] px-4 py-3 text-sm text-[#514A48] outline-none focus:border-[#A98079]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#705C55]">
                  Start time
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE2DC] px-4 py-3 text-sm text-[#514A48] outline-none focus:border-[#A98079]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#705C55]">
                  Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE2DC] px-4 py-3 text-sm text-[#514A48] outline-none focus:border-[#A98079]"
                >
                  <option>30 minutes</option>
                  <option>60 minutes</option>
                  <option>90 minutes</option>
                  <option>120 minutes</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#A98079] py-3 text-sm font-semibold text-white hover:bg-[#966D69]"
              >
                Save Schedule
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
