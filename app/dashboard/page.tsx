"use client";

import { useEffect, useState } from "react";

import {
 
  CheckSquare,
  Timer,
  BookOpen,
  BarChart3,
  
  Search,
  Bell,
  Plus,
  Clock3,
  Target,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Circle,
  Sparkles,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  X,
  Menu,
} from "lucide-react";

type Task = {
  id: number;
  title: string;
  subject: string;
  time: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Mengerjakan latihan JavaScript",
    subject: "Pemrograman",
    time: "09:00 AM",
    completed: true,
  },
  {
    id: 2,
    title: "Membaca materi Database",
    subject: "Basis Data",
    time: "11:00 AM",
    completed: false,
  },
  {
    id: 3,
    title: "Menyelesaikan tugas UI/UX",
    subject: "Design",
    time: "02:00 PM",
    completed: false,
  },
];

type CalendarEvent = {
  id: number;
  date: string;
  title: string;
  time: string;
  note: string;
};

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
const [selectedDate, setSelectedDate] = useState("");
const [calendarMonth, setCalendarMonth] = useState<Date | null>(null);

const [showEventForm, setShowEventForm] = useState(false);
const [eventTitle, setEventTitle] = useState("");
const [eventTime, setEventTime] = useState("");
const [eventNote, setEventNote] = useState("");
const [editingId, setEditingId] = useState<number | null>(null);

useEffect(() => {
  const today = new Date();
  setCalendarMonth(new Date(today.getFullYear(), today.getMonth(), 1));
  setSelectedDate(
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
  );
}, []);

const formatDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const changeMonth = (direction: number) => {
  if (!calendarMonth) return;

  setCalendarMonth(
    new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth() + direction,
      1
    )
  );
};

const saveEvent = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!eventTitle.trim() || !selectedDate) return;

  if (editingId !== null) {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === editingId
          ? {
              ...event,
              title: eventTitle,
              time: eventTime,
              note: eventNote,
            }
          : event
      )
    );
  } else {
    setEvents((prev) => [
      ...prev,
      {
        id: Date.now(),
        date: selectedDate,
        title: eventTitle,
        time: eventTime,
        note: eventNote,
      },
    ]);
  }

  setEventTitle("");
  setEventTime("");
  setEventNote("");
  setEditingId(null);
  setShowEventForm(false);
};

const editEvent = (event: CalendarEvent) => {
  setEditingId(event.id);
  setEventTitle(event.title);
  setEventTime(event.time);
  setEventNote(event.note);
  setShowEventForm(true);
};

const deleteEvent = (id: number) => {
  setEvents((prev) => prev.filter((event) => event.id !== id));
};
  // Real-time date and clock
useEffect(() => {
  const updateTime = () => {
    setCurrentTime(new Date());
  };

  updateTime();

  const interval = setInterval(updateTime, 1000);

  return () => clearInterval(interval);
}, []);

// Greeting based on time
const hour = currentTime?.getHours() ?? 0;

const greeting =
  hour >= 5 && hour < 11
    ? "Good morning! ☀️"
    : hour >= 11 && hour < 15
    ? "Good afternoon! 🌤️"
    : hour >= 15 && hour < 18
    ? "Good evening! 🌷"
    : "Good night! 🌙";

const motivation =
  hour >= 5 && hour < 11
    ? "A fresh start, a new opportunity. Make today count!"
    : hour >= 11 && hour < 15
    ? "Keep going! Every little progress matters."
    : hour >= 15 && hour < 18
    ? "You're doing great. Keep up the good work!"
    : "Take a moment to rest. You've done your best today.";


  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [newTask, setNewTask] = useState("");

  // Focus timer
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((previous) => {
        if (previous <= 1) {
          setIsRunning(false);
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Format timer
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");

  const remainingSeconds = (seconds % 60)
    .toString()
    .padStart(2, "0");

  // Task progress
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress =
    tasks.length > 0
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0;

  // Toggle task
  const toggleTask = (id: number) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Add task
  const addTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!newTask.trim()) return;

    const task: Task = {
      id: Date.now(),
      title: newTask,
      subject: "Personal",
      time: "Anytime",
      completed: false,
    };

    setTasks((previous) => [...previous, task]);
    setNewTask("");
  };

  // Reset timer
  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(25 * 60);
  };

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#514A48]">

   

    

        {/* MAIN CONTENT */}

        <main className="min-w-0 flex-1 px-5 py-7 md:px-10 md:py-9">

         {/* HEADER */}

<header className="mb-9 flex items-center justify-between">
  <div>
    <p className="mb-1 text-sm text-[#A69B95]">
      {currentTime
        ? currentTime.toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "Loading date..."}
    </p>

    <h2 className="text-2xl font-bold md:text-3xl">
      {greeting}
    </h2>

    <p className="mt-2 text-sm text-[#968A84]">
      {motivation}
    </p>

    <div className="mt-3 flex items-center gap-2 text-sm font-medium text-[#A98079]">
      <Clock3 size={16} />

      {currentTime
        ? currentTime.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          })
        : "--:--:--"}
    </div>
  </div>

 
  <div className="flex items-center gap-3">
    <button className="hidden h-10 w-10 items-center justify-center rounded-xl bg-white text-[#887E79] shadow-sm sm:flex">
      <Search size={18} />
    </button>

    <button className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#887E79] shadow-sm">
      <Bell size={18} />
      <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C69A96]" />
    </button>

    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8D9D5] font-semibold text-[#966D69]">
        A
      </div>

     
<button
  onClick={() =>
    window.dispatchEvent(new Event("open-ufm-sidebar"))
  }
  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EAE2DC] bg-white text-[#705C55] md:hidden"
  aria-label="Open menu"
>
  <Menu size={20} />
</button>
  
    </div>
  </div>
</header>

          {/* WELCOME CARD */}

          <section className="mb-7 flex flex-col justify-between gap-5 overflow-hidden rounded-3xl bg-[#EADBD6] p-6 md:flex-row md:items-center md:px-9 md:py-7">

            <div className="max-w-lg">

              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#96736E]">
                <Sparkles size={15} />
                YOUR STUDY JOURNEY
              </div>

              <h3 className="text-2xl font-bold leading-snug md:text-3xl">
                Every little step
                <br />
                brings you closer!
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#8C716C]">
                Take your time, stay focused, and
                enjoy your learning journey.
              </p>

              <button className="mt-5 flex items-center gap-2 rounded-xl bg-[#A98079] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#96736E]">
                Explore your tasks
                <ChevronRight size={16} />
              </button>

            </div>

            

          </section>
{/* INTERACTIVE CALENDAR */}

<section className="mb-8 rounded-2xl border border-[#EEE7E1] bg-[#FFFDFA] p-6">
  <div className="flex flex-wrap items-center justify-between gap-4">
    <div>
      <div className="flex items-center gap-2">
        <CalendarDays size={20} className="text-[#A98079]" />
        <h3 className="text-lg font-bold">My Calendar</h3>
      </div>
      <p className="mt-1 text-xs text-[#A69B95]">
        Plan your days and keep your activities organized.
      </p>
    </div>

    {calendarMonth && (
      <div className="flex items-center gap-3">
        <button
          onClick={() => changeMonth(-1)}
          className="rounded-lg border border-[#EEE7E1] p-2 text-[#A98079] hover:bg-[#F7F3EE]"
        >
          <ChevronLeft size={18} />
        </button>

        <span className="min-w-32 text-center text-sm font-semibold text-[#514A48]">
          {calendarMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </span>

        <button
          onClick={() => changeMonth(1)}
          className="rounded-lg border border-[#EEE7E1] p-2 text-[#A98079] hover:bg-[#F7F3EE]"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    )}
  </div>

  {calendarMonth && (
    <div className="mt-7">
      <div className="grid grid-cols-7 gap-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div
            key={day}
            className="py-2 text-center text-xs font-semibold text-[#A69B95]"
          >
            {day}
          </div>
        ))}

        {Array.from({
          length: new Date(
            calendarMonth.getFullYear(),
            calendarMonth.getMonth(),
            1
          ).getDay(),
        }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}

        {Array.from(
          {
            length: new Date(
              calendarMonth.getFullYear(),
              calendarMonth.getMonth() + 1,
              0
            ).getDate(),
          },
          (_, index) => index + 1
        ).map((day) => {
          const date = new Date(
            calendarMonth.getFullYear(),
            calendarMonth.getMonth(),
            day
          );

          const dateKey = formatDateKey(date);
          const isSelected = selectedDate === dateKey;
          const hasEvent = events.some((event) => event.date === dateKey);
          const isToday = formatDateKey(new Date()) === dateKey;

          return (
            <button
              key={day}
              onClick={() => {
                setSelectedDate(dateKey);
                setShowEventForm(false);
                setEditingId(null);
              }}
              className={`relative flex min-h-12 flex-col items-center justify-center rounded-xl text-sm transition sm:min-h-16 ${
                isSelected
                  ? "bg-[#A98079] font-bold text-white"
                  : isToday
                  ? "border border-[#C69A96] bg-[#F5EAE6] text-[#96736E]"
                  : "text-[#514A48] hover:bg-[#F7F3EE]"
              }`}
            >
              {day}
              {hasEvent && (
                <span
                  className={`mt-1 h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-white" : "bg-[#A98079]"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  )}

  <div className="mt-7 border-t border-[#EEE7E1] pt-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs text-[#A98079]">SELECTED DATE</p>
        <h4 className="mt-1 font-semibold text-[#514A48]">
          {selectedDate
            ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
                "en-US",
                {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                }
              )
            : "Select a date"}
        </h4>
      </div>

      <button
        onClick={() => {
          setEditingId(null);
          setEventTitle("");
          setEventTime("");
          setEventNote("");
          setShowEventForm(true);
        }}
        disabled={!selectedDate}
        className="flex items-center gap-2 rounded-xl bg-[#A98079] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#96736E] disabled:opacity-50"
      >
        <Plus size={16} />
        Add Activity
      </button>
    </div>

    {showEventForm && (
      <form
        onSubmit={saveEvent}
        className="mt-5 space-y-3 rounded-xl bg-[#F7F3EE] p-4"
      >
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-sm text-[#514A48]">
            {editingId !== null ? "Edit Activity" : "New Activity"}
          </h4>

          <button
            type="button"
            onClick={() => setShowEventForm(false)}
            className="text-[#A98079]"
          >
            <X size={18} />
          </button>
        </div>

        <input
          value={eventTitle}
          onChange={(e) => setEventTitle(e.target.value)}
          placeholder="Activity title..."
          required
          className="w-full rounded-lg border border-[#EADBD6] bg-white px-3 py-3 text-sm outline-none focus:border-[#A98079]"
        />

        <input
          type="time"
          value={eventTime}
          onChange={(e) => setEventTime(e.target.value)}
          className="w-full rounded-lg border border-[#EADBD6] bg-white px-3 py-3 text-sm outline-none focus:border-[#A98079]"
        />

        <textarea
          value={eventNote}
          onChange={(e) => setEventNote(e.target.value)}
          placeholder="Write your notes here..."
          rows={3}
          className="w-full resize-none rounded-lg border border-[#EADBD6] bg-white px-3 py-3 text-sm outline-none focus:border-[#A98079]"
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-[#A98079] py-3 text-sm font-semibold text-white hover:bg-[#96736E]"
        >
          Save Activity
        </button>
      </form>
    )}

    <div className="mt-5 space-y-3">
      {events.filter((event) => event.date === selectedDate).length > 0 ? (
        events
          .filter((event) => event.date === selectedDate)
          .map((event) => (
            <div
              key={event.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EEE7E1] p-4"
            >
              <div className="min-w-0 flex-1">
                <h5 className="text-sm font-semibold text-[#514A48]">
                  {event.title}
                </h5>
                <p className="mt-1 text-xs text-[#A98079]">
                  {event.time || "No time set"}
                </p>
                {event.note && (
                  <p className="mt-2 whitespace-pre-wrap text-xs text-[#968A84]">
                    {event.note}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => editEvent(event)}
                  className="rounded-lg bg-[#F5EAE6] px-3 py-2 text-xs text-[#96736E]"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteEvent(event.id)}
                  className="rounded-lg bg-[#F8EEEE] px-3 py-2 text-xs text-[#B56F6F]"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
      ) : (
        <p className="rounded-xl bg-[#F7F3EE] px-4 py-6 text-center text-sm text-[#A69B95]">
          No activities yet. Add something to your day!
        </p>
      )}
    </div>
  </div>
</section>

          {/* CONTENT GRID */}

          <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

            {/* TASKS */}

            <div className="rounded-2xl border border-[#EEE7E1] bg-[#FFFDFA] p-6 xl:col-span-2">

              <div className="mb-6 flex items-center justify-between">

                <div>
                  <h3 className="font-bold text-lg">
                    Today's Tasks
                  </h3>

                  <p className="mt-1 text-xs text-[#A69B95]">
                    Keep track of your daily activities
                  </p>
                </div>

                <span className="rounded-lg bg-[#F2E9E4] px-3 py-2 text-xs font-semibold text-[#96736E]">
                  {completedTasks}/{tasks.length} Done
                </span>

              </div>

              {/* ADD TASK FORM */}

              <form
                onSubmit={addTask}
                className="mb-5 flex gap-2"
              >
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Add a new study task..."
                  className="min-w-0 flex-1 rounded-xl border border-[#EEE7E1] bg-[#FAF8F5] px-4 py-3 text-sm outline-none transition focus:border-[#C69A96]"
                />

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-[#A98079] px-4 text-sm font-semibold text-white hover:bg-[#96736E]"
                >
                  <Plus size={17} />
                  <span className="hidden sm:inline">Add</span>
                </button>
              </form>

              {/* TASK LIST */}

              <div className="flex flex-col gap-3">

                {tasks.map((task) => (

                  <div
                    key={task.id}
                    className="flex items-center gap-3 rounded-xl border border-[#F0EAE5] p-4 transition hover:bg-[#FAF8F5]"
                  >

                    <button
                      onClick={() => toggleTask(task.id)}
                      className="shrink-0"
                      aria-label="Toggle task completion"
                    >
                      {task.completed ? (
                        <CheckCircle2
                          size={21}
                          className="text-[#91A28B]"
                        />
                      ) : (
                        <Circle
                          size={21}
                          className="text-[#C9B9B2]"
                        />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">

                      <p
                        className={`truncate text-sm font-semibold ${
                          task.completed
                            ? "text-[#B5AAA4] line-through"
                            : "text-[#514A48]"
                        }`}
                      >
                        {task.title}
                      </p>

                      <p className="mt-1 text-xs text-[#A69B95]">
                        {task.subject}
                      </p>

                    </div>

                    <div className="flex shrink-0 items-center gap-1 text-xs text-[#A69B95]">
                      <Clock3 size={13} />
                      {task.time}
                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* FOCUS TIMER */}

            <div className="rounded-2xl border border-[#EEE7E1] bg-[#FFFDFA] p-6">

              <div className="mb-5">
                <h3 className="font-bold text-lg">
                  Focus Timer
                </h3>

                <p className="mt-1 text-xs text-[#A69B95]">
                  Time to concentrate!
                </p>
              </div>

              <div className="flex flex-col items-center py-5">

                <div className="relative flex h-48 w-48 items-center justify-center rounded-full border-[9px] border-[#F0E7E2]">

                  <div className="absolute inset-0 rounded-full border-[9px] border-[#C69A96] border-r-transparent border-b-transparent rotate-45" />

                  <div className="text-center">
                    <Timer
                      size={23}
                      className="mx-auto mb-2 text-[#A98079]"
                    />

                    <p className="text-4xl font-bold tracking-tight">
                      {minutes}:{remainingSeconds}
                    </p>

                    <p className="mt-2 text-xs text-[#A69B95]">
                      Focus Session
                    </p>
                  </div>

                </div>

                <div className="mt-7 flex items-center gap-3">

                  <button
                    onClick={() => setIsRunning(!isRunning)}
                    disabled={seconds === 0}
                    className="flex items-center gap-2 rounded-xl bg-[#A98079] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#96736E] disabled:opacity-50"
                  >
                    {isRunning ? (
                      <>
                        <Pause size={16} />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play size={16} />
                        Start
                      </>
                    )}
                  </button>

                  <button
                    onClick={resetTimer}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2E9E4] text-[#96736E] hover:bg-[#EADBD6]"
                    aria-label="Reset timer"
                  >
                    <RotateCcw size={17} />
                  </button>

                </div>

                <p className="mt-5 text-xs text-[#A69B95]">
                  25 minutes focus session
                </p>

              </div>

            </div>

          </section>

          {/* FOOTER */}

          <footer className="mt-9 flex flex-col items-center justify-between gap-2 border-t border-[#EAE2DC] pt-6 text-xs text-[#A69B95] sm:flex-row">

            <p>Made with ♡ for your learning journey.</p>

            <p>© 2026 UrFocusMate</p>

          </footer>

        </main>

      

    </div>
  );
}