import React, { useState, useEffect } from "react";

const COLOR_OPTIONS = [
  { name: "Yellow", tw: "bg-yellow-note" },
  { name: "Pink", tw: "bg-pink-note" },
  { name: "Mint", tw: "bg-mint-note" },
  { name: "Blue", tw: "bg-blue-note" },
  { name: "Purple", tw: "bg-purple-note" },
];


const CATEGORY_OPTIONS = ["General", "Work", "Study", "Personal", "Idea"];

export default function App() {
  // THEME
  const [dark, setDark] = useState(false);

  // FORM STATE
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [color, setColor] = useState(COLOR_OPTIONS[0].tw);
  const [category, setCategory] = useState("General");

  // NOTES
  const [notes, setNotes] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // FILTERS
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [showArchived, setShowArchived] = useState(false);

  // POPUPS
  const [viewNote, setViewNote] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);

  // LOAD NOTES FROM LOCALSTORAGE
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes-pro"));
    if (saved) setNotes(saved);
  }, []);

  // SAVE NOTES
  useEffect(() => {
    localStorage.setItem("notes-pro", JSON.stringify(notes));
  }, [notes]);

  const resetForm = () => {
    setTitle("");
    setDetails("");
    setColor(COLOR_OPTIONS[0].tw);
    setCategory("General");
    setEditIndex(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;

    const noteData = {
      title,
      details,
      color,
      category,
      pinned: false,
      favorite: false,
      archived: false,
      createdAt: Date.now(),
    };

    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = { ...updated[editIndex], ...noteData };
      sortAndSetNotes(updated);
    } else {
      sortAndSetNotes([...notes, noteData]);
    }

    resetForm();
  };

  const sortAndSetNotes = (arr) => {
    const pinned = arr.filter((n) => n.pinned && !n.archived);
    const normal = arr.filter((n) => !n.pinned && !n.archived);
    const archived = arr.filter((n) => n.archived);
    setNotes([...pinned, ...normal, ...archived]);
  };

  const handleTogglePin = (index) => {
    const updated = [...notes];
    updated[index].pinned = !updated[index].pinned;
    sortAndSetNotes(updated);
  };

  const handleToggleFavorite = (index) => {
    const updated = [...notes];
    updated[index].favorite = !updated[index].favorite;
    sortAndSetNotes(updated);
  };

  const handleArchiveToggle = (index) => {
    const updated = [...notes];
    updated[index].archived = !updated[index].archived;
    sortAndSetNotes(updated);
  };

  const handleDelete = () => {
    const updated = notes.filter((_, i) => i !== deleteIndex);
    sortAndSetNotes(updated);
    setDeleteIndex(null);
  };

  // FILTERING
const filteredNotes = notes.filter((n) => {
  // ARCHIVE FILTER
  if (!showArchived && n.archived) return false;
  if (showArchived && !n.archived) return false;

  // CATEGORY FILTER (work correctly now)
  if (filterCategory !== "All") {
    if (n.category !== filterCategory) return false;
  }

  // SEARCH FILTER
  const q = search.toLowerCase();
  return (
    n.title.toLowerCase().includes(q) ||
    n.details.toLowerCase().includes(q)
  );
});


  const containerClasses = dark
    ? "min-h-screen px-6 py-8 bg-slate-900 text-slate-100"
    : "min-h-screen px-6 py-8 bg-gradient-to-br from-pink-100 via-slate-100 to-blue-100 text-slate-900";

  return (
    <div className={containerClasses}>
      {/* TOP BAR */}
      <div className="max-w-6xl mx-auto flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Notes Workspace
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Create, organize, pin, archive and manage your notes in one place.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <input
            type="text"
            placeholder="Search notes..."
            className="px-4 py-2 rounded-xl bg-white/80 border border-slate-200 shadow-sm text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 rounded-xl bg-slate-800 text-white text-sm shadow hover:opacity-90 transition"
          >
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </div>

      {/* FILTER BAR */}
{/* FILTER BAR */}
<div className="max-w-6xl mx-auto mb-6 flex flex-wrap gap-3 items-center justify-between">
  <div className="flex flex-wrap gap-2">

    {/* ALL TAB */}
    <button
      onClick={() => setFilterCategory("All")}
      className={`px-3 py-1 rounded-full text-xs font-semibold border ${
        filterCategory === "All"
          ? "bg-slate-900 text-white border-slate-900"
          : "bg-white/80 border-slate-200"
      }`}
    >
      All
    </button>

    {/* CATEGORY TABS */}
    {CATEGORY_OPTIONS.map((cat) => (
      <button
        key={cat}
        onClick={() => {
          setFilterCategory(cat);  // show only selected category
          setCategory(cat);        // form notes will also be saved in this category
        }}
        className={`px-3 py-1 rounded-full text-xs font-semibold border ${
          filterCategory === cat
            ? "bg-slate-900 text-white border-slate-900"
            : "bg-white/80 border-slate-200"
        }`}
      >
        {cat}
      </button>
    ))}
  </div>

  {/* ACTIVE / ARCHIVED SWITCH */}
  <div className="flex items-center gap-3">
    <button
      onClick={() => setShowArchived(false)}
      className={`px-3 py-1 rounded-full text-xs font-semibold border ${
        !showArchived
          ? "bg-blue-600 text-white border-blue-600"
          : "bg-white/80 border-slate-200"
      }`}
    >
      Active
    </button>

    <button
      onClick={() => setShowArchived(true)}
      className={`px-3 py-1 rounded-full text-xs font-semibold border ${
        showArchived
          ? "bg-blue-600 text-white border-blue-600"
          : "bg-white/80 border-slate-200"
      }`}
    >
      Archived
    </button>
  </div>
</div>


      {/* FORM */}
      <div className="max-w-6xl mx-auto mb-10">
        <form
          onSubmit={handleSubmit}
          className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-slate-200 p-6 md:p-8 flex flex-col gap-4"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Note title..."
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <select
              className="w-full md:w-40 px-3 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <textarea
            placeholder="Write your note details..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm h-28 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          {/* COLOR PICKER + ACTIONS */}
          <div className="flex flex-col md:flex-row justify-between gap-4 items-start md:items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">
                Color:
              </span>

              <div className="flex gap-2">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.tw)}
                    className={`w-7 h-7 rounded-full border ${
                      color === c.tw
                        ? "ring-2 ring-slate-900 border-slate-900"
                        : "border-slate-300"
                    } ${c.tw}`}
                  ></button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              {editIndex !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 rounded-xl text-sm border border-slate-300 bg-white hover:bg-slate-50"
                >
                  Cancel Edit
                </button>
              )}

              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-sm font-semibold bg-linear-to-r from-blue-600 to-purple-600 text-white shadow hover:opacity-90 transition"
              >
                {editIndex !== null ? "Save Changes" : "Add Note"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* NOTES GRID */}
      <div className="max-w-6xl mx-auto">
        {filteredNotes.length === 0 ? (
          <p className="text-center text-slate-500 mt-10">
            No notes found. Start by creating one above.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* ⭐ UPDATED PREMIUM CARD STARTS HERE */}
            {filteredNotes.map((note, index) => (
              <div
                key={index}
                className={`relative p-6 rounded-3xl shadow-lg border border-white/40 
                            backdrop-blur-xl bg-white/70 hover:bg-white/90 
                            hover:shadow-2xl transition-all duration-300
                            hover:-translate-y-2 ${note.color}`}
              >
                {/* PIN + FAV */}
                <div className="absolute top-4 right-4 flex gap-3">
                  <button
                    onClick={() => handleToggleFavorite(index)}
                    className="text-yellow-500 text-xl hover:scale-110 transition"
                    title="Favorite"
                  >
                    {note.favorite ? "★" : "☆"}
                  </button>

                  <button
                    onClick={() => handleTogglePin(index)}
                    className="text-pink-600 text-xl hover:scale-110 transition"
                    title="Pin"
                  >
                    {note.pinned ? "📌" : "📍"}
                  </button>
                </div>

                {/* CATEGORY */}
                <span className="inline-block px-3 py-1 text-[11px] font-semibold 
                                 uppercase tracking-wide bg-white/70 
                                 border border-slate-300 rounded-full text-slate-700 mb-3">
                  {note.category}
                </span>

                {/* TITLE */}
                <h3
                  className="mt-1 text-xl font-bold text-slate-900 cursor-pointer leading-tight"
                  onClick={() => setViewNote(note)}
                >
                  {note.title}
                </h3>

                {/* DETAILS */}
                <p
                  className="mt-3 text-[15px] text-slate-700 line-clamp-4 cursor-pointer leading-relaxed"
                  onClick={() => setViewNote(note)}
                >
                  {note.details}
                </p>

                {/* FOOTER */}
                <div className="mt-5 flex justify-between items-center text-xs text-slate-500">
                  <span>
                    {new Date(note.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>

                  <div className="flex gap-4">
                    <button
                      className="text-blue-700 font-semibold hover:underline"
                      onClick={() => {
                        setEditIndex(index);
                        setTitle(note.title);
                        setDetails(note.details);
                        setColor(note.color);
                        setCategory(note.category);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="text-red-600 font-semibold hover:underline"
                      onClick={() => setDeleteIndex(index)}
                    >
                      Delete
                    </button>

                    <button
                      className="text-purple-700 font-semibold hover:underline"
                      onClick={() => handleArchiveToggle(index)}
                    >
                      {note.archived ? "Unarchive" : "Archive"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {/* ⭐ PREMIUM CARD ENDS HERE */}
          </div>
        )}
      </div>

      {/* VIEW POPUP */}
      {viewNote && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-11/12 max-w-lg p-8">
            <h2 className="text-2xl font-bold mb-2 text-slate-900">
              {viewNote.title}
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              {viewNote.category} •{" "}
              {new Date(viewNote.createdAt).toLocaleString("en-IN")}
            </p>
            <p className="text-slate-800 whitespace-pre-wrap">
              {viewNote.details}
            </p>

            <button
              onClick={() => setViewNote(null)}
              className="mt-6 w-full py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* DELETE POPUP */}
      {deleteIndex !== null && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-80 p-6">
            <h2 className="text-lg font-bold mb-3 text-slate-900">
              Delete this note?
            </h2>

            <p className="text-sm text-slate-600 mb-5">
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteIndex(null)}
                className="px-4 py-2 rounded-xl text-sm bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-xl text-sm bg-red-500 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
