
"use client";

import { useEffect, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Coffee,
  Brain,
} from "lucide-react";

export default function FocusPage() {
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const focusTime = 25 * 60;
  const breakTime = 5 * 60;

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  function changeMode(nextMode: "focus" | "break") {
    setMode(nextMode);
    setIsRunning(false);
    setSeconds(nextMode === "focus" ? focusTime : breakTime);
  }

  function resetTimer() {
    setIsRunning(false);
    setSeconds(mode === "focus" ? focusTime : breakTime);
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const progress =
    mode === "focus"
      ? ((focusTime - seconds) / focusTime) * 100
      : ((breakTime - seconds) / breakTime) * 100;

  return (
    <div className="min-h-screen bg-[#F7F3EE] px-6 py-8 md:px-10">
      {/* HEADER */}
      <div className="mb-8">
        <p className="mb-2 text-sm text-[#A98079]">Stay focused ✦</p>
        <h1 className="text-3xl font-bold text-[#514A48]">
          Focus Timer
        </h1>
        <p className="mt-2 text-sm text-[#968B85]">
          Take one step at a time. You can do this!
        </p>
      </div>

      {/* TIMER CARD */}
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#EAE2DC] bg-[#FFFDFA] px-6 py-10 text-center md:px-12">
        <div className="mb-8 flex justify-center gap-3">
          <button
            onClick={() => changeMode("focus")}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
              mode === "focus"
                ? "bg-[#EDE0DD] text-[#966D69]"
                : "text-[#968B85] hover:bg-[#F7F3EE]"
            }`}
          >
            <Brain size={17} />
            Focus
          </button>

          <button
            onClick={() => changeMode("break")}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
              mode === "break"
                ? "bg-[#EDE0DD] text-[#966D69]"
                : "text-[#968B85] hover:bg-[#F7F3EE]"
            }`}
          >
            <Coffee size={17} />
            Short Break
          </button>
        </div>

        <div className="mx-auto mb-8 flex h-64 w-64 items-center justify-center rounded-full border-[10px] border-[#F2E5E1] relative">
          <div
            className="absolute inset-[-10px] rounded-full border-[10px] border-[#A98079] transition-all"
            style={{
              clipPath: `inset(0 ${100 - progress}% 0 0)`,
            }}
          />

          <div className="relative">
            <p className="text-6xl font-bold tabular-nums text-[#514A48]">
              {String(minutes).padStart(2, "0")}:
              {String(remainingSeconds).padStart(2, "0")}
            </p>
            <p className="mt-3 text-sm text-[#A69B95]">
              {mode === "focus" ? "Time to focus" : "Take a little break"}
            </p>
          </div>
        </div>

        <p className="mb-6 text-sm text-[#968B85]">
          {seconds === 0
            ? "Session complete! Great job ✨"
            : isRunning
              ? "Keep going, you're doing great!"
              : "Ready when you are."}
        </p>

        <div className="flex justify-center gap-3">
          <button
            onClick={() => setIsRunning(!isRunning)}
            disabled={seconds === 0}
            className="flex min-w-36 items-center justify-center gap-2 rounded-xl bg-[#A98079] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#966D69] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? <Pause size={18} /> : <Play size={18} />}
            {isRunning ? "Pause" : "Start"}
          </button>

          <button
            onClick={resetTimer}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#EAE2DC] px-5 py-3 text-sm font-semibold text-[#887E79] transition hover:bg-[#F7F3EE]"
          >
            <RotateCcw size={17} />
            Reset
          </button>
        </div>
      </div>

      {/* REMINDER */}
      <div className="mx-auto mt-6 max-w-2xl rounded-2xl bg-[#F2E9E4] p-5">
        <p className="font-semibold text-[#705C55]">
          🌷 Little reminder
        </p>
        <p className="mt-1 text-sm leading-6 text-[#887E79]">
          Don't forget to take a break. Rest is also part of being productive.
        </p>
      </div>
    </div>
  );
}
