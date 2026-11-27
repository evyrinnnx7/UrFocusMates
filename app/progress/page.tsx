
"use client";

import { useState } from "react";
import {
  TrendingUp,
  Clock,
  BookOpen,
  Target,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const weeklyData = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 1.5 },
  { day: "Wed", hours: 3 },
  { day: "Thu", hours: 2 },
  { day: "Fri", hours: 4 },
  { day: "Sat", hours: 1 },
  { day: "Sun", hours: 2.5 },
];

const subjects = [
  { name: "Web Programming", progress: 85, detail: "12 study sessions" },
  { name: "Mathematics", progress: 65, detail: "8 study sessions" },
  { name: "Database", progress: 72, detail: "9 study sessions" },
  { name: "English", progress: 90, detail: "14 study sessions" },
];

const activities = [
  { title: "Next.js Routing", subject: "Web Programming", duration: "45 min", date: "Today" },
  { title: "Algebra Exercises", subject: "Mathematics", duration: "30 min", date: "Today" },
  { title: "SQL Basics", subject: "Database", duration: "50 min", date: "Yesterday" },
  { title: "Vocabulary Practice", subject: "English", duration: "25 min", date: "Yesterday" },
];

export default function ProgressPage() {
  const [week, setWeek] = useState(0);

  const totalHours = weeklyData.reduce((total, item) => total + item.hours, 0);
  const maxHours = Math.max(...weeklyData.map((item) => item.hours));

  return (
    <div className="min-h-screen bg-[#F7F3EE] p-6 lg:p-9">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <p className="text-sm text-[#A98079]">YOUR LEARNING JOURNEY</p>
          <h1 className="mt-2 text-3xl font-semibold text-[#514A48]">
            Study Progress
          </h1>
          <p className="mt-2 text-sm text-[#938783]">
            See how far you have come and keep moving forward.
          </p>
        </div>

        {/* SUMMARY */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#EADBD6] bg-[#FFFDFA] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#938783]">Study Hours</p>
              <Clock size={19} className="text-[#A98079]" />
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-[#514A48]">
              {totalHours}h
            </h2>
            <p className="mt-2 text-xs text-[#A99C97]">This week's activity</p>
          </div>

          <div className="rounded-2xl border border-[#EADBD6] bg-[#FFFDFA] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#938783]">Study Sessions</p>
              <BookOpen size={19} className="text-[#A98079]" />
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-[#514A48]">18</h2>
            <p className="mt-2 text-xs text-[#A99C97]">Sessions completed</p>
          </div>

          <div className="rounded-2xl border border-[#EADBD6] bg-[#FFFDFA] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#938783]">Weekly Goal</p>
              <Target size={19} className="text-[#A98079]" />
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-[#514A48]">75%</h2>
            <p className="mt-2 text-xs text-[#A99C97]">Goal achievement</p>
          </div>
        </div>

        {/* WEEKLY CHART */}
        <div className="mt-6 rounded-2xl border border-[#EADBD6] bg-[#FFFDFA] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-[#514A48]">Weekly Activity</h2>
              <p className="mt-1 text-xs text-[#A99C97]">
                Your study time throughout the week
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setWeek(week - 1)}
                className="rounded-lg border border-[#EADBD6] p-2 text-[#A98079] hover:bg-[#F7F3EE]"
              >
                <ChevronLeft size={17} />
              </button>
              <span className="text-sm text-[#514A48]">
                {week === 0 ? "This Week" : week > 0 ? `Week +${week}` : `Week ${week}`}
              </span>
              <button
                onClick={() => setWeek(week + 1)}
                className="rounded-lg border border-[#EADBD6] p-2 text-[#A98079] hover:bg-[#F7F3EE]"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>

          <div className="mt-8 flex h-52 items-end justify-around gap-3 border-b border-[#EADBD6] px-2">
            {weeklyData.map((item) => (
              <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                <span className="text-xs text-[#938783]">{item.hours}h</span>
                <div
                  className="w-full max-w-12 rounded-t-lg bg-[#D9BDB5] transition hover:bg-[#A98079]"
                  style={{ height: `${(item.hours / maxHours) * 65}%` }}
                />
                <span className="text-xs text-[#938783]">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SUBJECT PROGRESS */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <section className="rounded-2xl border border-[#EADBD6] bg-[#FFFDFA] p-6">
            <h2 className="font-semibold text-[#514A48]">Subject Progress</h2>
            <p className="mt-1 text-xs text-[#A99C97]">
              Your learning progress by subject
            </p>

            <div className="mt-7 space-y-7">
              {subjects.map((subject) => (
                <div key={subject.name}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#514A48]">
                      {subject.name}
                    </span>
                    <span className="text-sm text-[#A98079]">
                      {subject.progress}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#F0E8E3]">
                    <div
                      className="h-full rounded-full bg-[#B99087]"
                      style={{ width: `${subject.progress}%` }}
                    />
                  </div>

                  <p className="mt-2 text-xs text-[#A99C97]">
                    {subject.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* RECENT ACTIVITY */}
          <section className="rounded-2xl border border-[#EADBD6] bg-[#FFFDFA] p-6">
            <h2 className="font-semibold text-[#514A48]">Recent Activity</h2>
            <p className="mt-1 text-xs text-[#A99C97]">
              Your latest study sessions
            </p>

            <div className="mt-6 space-y-5">
              {activities.map((activity, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5EAE6]">
                    <BookOpen size={17} className="text-[#A98079]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-medium text-[#514A48]">
                      {activity.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A99C97]">
                      {activity.subject}
                    </p>
                    <p className="mt-2 text-xs text-[#A98079]">
                      {activity.duration} · {activity.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#EADBD6] bg-[#F5EAE6] p-5">
          <TrendingUp size={22} className="shrink-0 text-[#A98079]" />
          <div>
            <h3 className="text-sm font-semibold text-[#514A48]">
              Keep up the good work!
            </h3>
            <p className="mt-1 text-xs text-[#938783]">
              Every small study session brings you closer to your goals.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
