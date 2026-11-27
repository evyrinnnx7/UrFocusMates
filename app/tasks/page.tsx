
"use client";

import { useState } from "react";
import {
  Plus,
  CheckCircle2,
  Circle,
  Trash2,
  ClipboardList,
} from "lucide-react";

type Task = {
  id: number;
  title: string;
  subject: string;
  dueDate: string;
  completed: boolean;
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Finish mathematics homework",
      subject: "Mathematics",
      dueDate: "2026-11-28",
      completed: false,
    },
    {
      id: 2,
      title: "Practice Next.js routing",
      subject: "Web Programming",
      dueDate: "2026-11-29",
      completed: true,
    },
  ]);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");

  function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim() || !subject.trim() || !dueDate) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: title.trim(),
        subject: subject.trim(),
        dueDate,
        completed: false,
      },
    ]);

    setTitle("");
    setSubject("");
    setDueDate("");
  }

  function toggleTask(id: number) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id: number) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;

  return (
    <div className="min-h-screen bg-[#F7F3EE] px-6 py-8 md:px-10">
      <div className="mb-8">
        <p className="mb-2 text-sm text-[#A98079]">Stay organized ✦</p>
        <h1 className="text-3xl font-bold text-[#514A48]">My Tasks</h1>
        <p className="mt-2 text-sm text-[#968B85]">
          Keep track of your assignments and daily tasks.
        </p>
      </div>

      {/* TASK SUMMARY */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Tasks", value: tasks.length },
          { label: "Completed", value: completedTasks },
          { label: "Pending", value: pendingTasks },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#EAE2DC] bg-[#FFFDFA] p-5"
          >
            <p className="text-sm text-[#968B85]">{item.label}</p>
            <h2 className="mt-2 text-2xl font-bold text-[#514A48]">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* ADD TASK */}
      <section className="mb-8 rounded-2xl border border-[#EAE2DC] bg-[#FFFDFA] p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2E5E1] text-[#A98079]">
            <Plus size={20} />
          </div>
          <div>
            <h2 className="font-bold text-[#514A48]">Add New Task</h2>
            <p className="text-xs text-[#A69B95]">
              Write down what you need to do
            </p>
          </div>
        </div>

        <form onSubmit={addTask} className="grid gap-4 md:grid-cols-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task name"
            className="rounded-xl border border-[#EAE2DC] bg-white px-4 py-3 text-sm text-[#514A48] outline-none focus:border-[#A98079]"
            required
          />

          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="rounded-xl border border-[#EAE2DC] bg-white px-4 py-3 text-sm text-[#514A48] outline-none focus:border-[#A98079]"
            required
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-xl border border-[#EAE2DC] bg-white px-4 py-3 text-sm text-[#514A48] outline-none focus:border-[#A98079]"
            required
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#A98079] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#966D69]"
          >
            <Plus size={17} />
            Add Task
          </button>
        </form>
      </section>

      {/* TASK LIST */}
      <section className="rounded-2xl border border-[#EAE2DC] bg-[#FFFDFA] p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#514A48]">
            Your Task List
          </h2>
          <p className="mt-1 text-xs text-[#A69B95]">
            Check your tasks as you complete them.
          </p>
        </div>

        {tasks.length === 0 ? (
          <div className="py-12 text-center">
            <ClipboardList
              size={32}
              className="mx-auto mb-3 text-[#C6B5AE]"
            />
            <p className="text-sm font-medium text-[#705C55]">
              No tasks yet
            </p>
            <p className="mt-1 text-xs text-[#A69B95]">
              Add a task to get started.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 rounded-xl border border-[#F0E8E3] p-4"
              >
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.completed ? "Mark as pending" : "Mark as completed"}
                  className="shrink-0 text-[#A98079]"
                >
                  {task.completed ? (
                    <CheckCircle2 size={22} />
                  ) : (
                    <Circle size={22} />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-semibold ${
                      task.completed
                        ? "text-[#B6AAA4] line-through"
                        : "text-[#514A48]"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="mt-1 text-xs text-[#A69B95]">
                    {task.subject} · Due{" "}
                    {new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(
                      "en-US",
                      { day: "numeric", month: "short", year: "numeric" }
                    )}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label="Delete task"
                  className="shrink-0 rounded-lg p-2 text-[#A98079] hover:bg-[#F7EDEA]"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
