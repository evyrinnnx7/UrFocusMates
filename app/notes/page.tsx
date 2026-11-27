"use client";

import { useState } from "react";
import {
  BookOpen,
  Plus,
  Search,
  Pin,
  Clock,
  FileText,
  Trash2,
  Save,
} from "lucide-react";

type Note = {
  id: number;
  title: string;
  subject: string;
  content: string;
  date: string;
};

const initialNotes: Note[] = [
  {
    id: 1,
    title: "Dasar-Dasar Next.js",
    subject: "Web Programming",
    content:
      "Next.js adalah framework React yang digunakan untuk membangun aplikasi web.\n\nBeberapa konsep penting:\n\n• App Router\n• Pages dan Layouts\n• Routing\n• Client Component dan Server Component\n\nNext.js memiliki struktur folder app untuk mengatur halaman dan routing.",
    date: "27 Nov 2026",
  },
  {
    id: 2,
    title: "Catatan JavaScript",
    subject: "Programming",
    content:
      "JavaScript merupakan bahasa pemrograman yang digunakan untuk membuat halaman web menjadi interaktif.\n\nMateri yang perlu dipelajari:\n\n• Variable\n• Data Types\n• Function\n• Array\n• Object\n• Conditional",
    date: "26 Nov 2026",
  },
];

export default function NotesPage() {
  const [notes, setNotes] = useState(initialNotes);
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");

  const selectedNote = notes.find((note) => note.id === selectedId);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  function updateNote(field: "title" | "subject" | "content", value: string) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === selectedId ? { ...note, [field]: value } : note
      )
    );
  }

  function addNote() {
    const newNote: Note = {
      id: Date.now(),
      title: "Untitled Note",
      subject: "General",
      content: "",
      date: new Date().toLocaleDateString("id-ID"),
    };

    setNotes((prev) => [newNote, ...prev]);
    setSelectedId(newNote.id);
  }

  function deleteNote() {
    if (!selectedNote) return;

    const remaining = notes.filter((note) => note.id !== selectedId);
    setNotes(remaining);
    setSelectedId(remaining[0]?.id ?? 0);
  }

  return (
    <div className="min-h-screen bg-[#F7F3EE] p-6 lg:p-9">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm text-[#A98079]">YOUR STUDY SPACE</p>
          <h1 className="mt-2 text-3xl font-semibold text-[#514A48]">
            My Notes
          </h1>
          <p className="mt-2 text-sm text-[#938783]">
            Keep your ideas and learning materials in one place.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          {/* LEFT PANEL */}
          <aside className="rounded-2xl border border-[#EADBD6] bg-[#FFFDFA] p-5">
            <button
              onClick={addNote}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A98079] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#927069]"
            >
              <Plus size={18} />
              Create New Note
            </button>

            <div className="relative mt-6">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A99C97]"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notes..."
                className="w-full rounded-xl border border-[#EADBD6] bg-[#F7F3EE] py-3 pl-10 pr-3 text-sm text-[#514A48] outline-none focus:border-[#A98079]"
              />
            </div>

            <div className="mb-4 mt-7 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#514A48]">
                All Notes
              </h2>
              <span className="text-xs text-[#A99C97]">
                {notes.length} notes
              </span>
            </div>

            <div className="space-y-2">
              {filteredNotes.map((note) => (
                <button
                  key={note.id}
                  onClick={() => setSelectedId(note.id)}
                  className={`w-full rounded-xl p-4 text-left transition ${
                    selectedId === note.id
                      ? "border border-[#D9BDB5] bg-[#F5EAE6]"
                      : "border border-transparent hover:bg-[#F7F3EE]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-[#A98079]" />
                    <span className="truncate text-sm font-medium text-[#514A48]">
                      {note.title || "Untitled Note"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#A99C97]">
                    {note.subject}
                  </p>
                  <p className="mt-1 text-xs text-[#B5A9A4]">{note.date}</p>
                </button>
              ))}

              {filteredNotes.length === 0 && (
                <p className="py-8 text-center text-sm text-[#A99C97]">
                  No notes found.
                </p>
              )}
            </div>
          </aside>

          {/* EDITOR */}
          <section className="min-h-[650px] rounded-2xl border border-[#EADBD6] bg-[#FFFDFA] p-6 lg:p-9">
            {selectedNote ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E8E3] pb-5">
                  <div>
                    <p className="text-xs text-[#A98079]">NOTE EDITOR</p>
                    <p className="mt-1 text-xs text-[#A99C97]">
                      <Clock size={12} className="mr-1 inline" />
                      Last edited: {selectedNote.date}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={deleteNote}
                      className="rounded-lg border border-[#EADBD6] p-2.5 text-[#A98079] hover:bg-[#F7F3EE]"
                      title="Delete note"
                    >
                      <Trash2 size={17} />
                    </button>
                    <div className="flex items-center gap-2 rounded-lg bg-[#F5EAE6] px-3 py-2 text-xs text-[#927069]">
                      <Save size={15} />
                      Auto update
                    </div>
                  </div>
                </div>

                <input
                  value={selectedNote.title}
                  onChange={(e) => updateNote("title", e.target.value)}
                  placeholder="Give your note a title..."
                  className="mt-7 w-full bg-transparent text-2xl font-semibold text-[#514A48] outline-none placeholder:text-[#C6B9B3]"
                />

                <div className="mt-5 flex items-center gap-3">
                  <BookOpen size={16} className="text-[#A98079]" />
                  <input
                    value={selectedNote.subject}
                    onChange={(e) => updateNote("subject", e.target.value)}
                    placeholder="Subject"
                    className="w-full max-w-xs bg-transparent text-sm text-[#A98079] outline-none placeholder:text-[#C6B9B3]"
                  />
                </div>

                <div className="my-7 border-t border-[#F0E8E3]" />

                <textarea
                  value={selectedNote.content}
                  onChange={(e) => updateNote("content", e.target.value)}
                  placeholder="Start writing your notes here..."
                  className="min-h-[420px] w-full resize-none bg-transparent text-[15px] leading-8 text-[#625956] outline-none placeholder:text-[#C6B9B3]"
                />

                <div className="mt-5 flex items-center justify-between border-t border-[#F0E8E3] pt-4 text-xs text-[#B5A9A4]">
                  <span>{selectedNote.content.length} characters</span>
                  <span>UrFocusMate Notes</span>
                </div>
              </>
            ) : (
              <div className="flex min-h-[550px] flex-col items-center justify-center text-center">
                <FileText size={40} className="text-[#D9BDB5]" />
                <h2 className="mt-4 font-semibold text-[#514A48]">
                  No note selected
                </h2>
                <p className="mt-2 text-sm text-[#A99C97]">
                  Create a new note to start writing.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}