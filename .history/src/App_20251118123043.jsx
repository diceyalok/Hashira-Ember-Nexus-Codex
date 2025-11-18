import React, { useState } from 'react'

const noteThemes = [
  'from-slate-950/90 via-slate-900/80 to-slate-800/70 border-slate-700 text-slate-200',
  'from-slate-950/90 via-emerald-950/60 to-emerald-900/50 border-emerald-800/70 text-emerald-100',
  'from-slate-950/90 via-cyan-950/60 to-slate-900/50 border-cyan-800/60 text-cyan-100',
  'from-slate-950/90 via-rose-950/60 to-slate-900/50 border-rose-800/60 text-rose-100',
  'from-slate-950/90 via-violet-950/60 to-slate-900/50 border-violet-800/60 text-violet-100'
]

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const isFormValid = title.trim().length > 0 && details.trim().length > 0

  const submithandler = (e) => {
    e.preventDefault()
    if (!isFormValid) return

    const newNote = {
      id: crypto.randomUUID(),
      title: title.trim(),
      details: details.trim(),
      createdAt: new Date()
    }

    setTask((prev) => [...prev, newNote])
    setTitle('')
    setDetails('')
  }

  const deleteNote = (noteId) => {
    setTask((prev) => prev.filter((note) => note.id !== noteId))
  }

  const formattedNotes = [...task].reverse()
  
  return (
    <div className="min-h-screen bg-linear-to-br from-[#05070f] via-[#060b16] to-black text-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-6xl rounded-3xl bg-slate-950/70 border border-slate-900 shadow-2xl shadow-emerald-900/30 backdrop-blur-2xl overflow-hidden">
        {/* Top bar */}
        <div className="flex flex-wrap gap-6 items-center justify-between px-8 py-5 border-b border-slate-800 bg-slate-900/80">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Notes Studio
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Capture your thoughts, ideas, and todos in one clean space.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-800/70 px-3 py-1 font-semibold text-emerald-300">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Auto-save ready
            </span>
            <span className="hidden sm:inline-flex text-slate-300 font-medium">
              {task.length} {task.length === 1 ? 'note' : 'notes'}
            </span>
          </div>
        </div>

        <div className="lg:flex divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          {/* Form section */}
          <form
            onSubmit={submithandler}
            className="flex flex-col gap-5 lg:w-1/2 p-6 md:p-8 bg-slate-950/60"
          >
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
              Add a new note
            </h2>
            <p className="text-sm text-slate-400 mb-2">
              Give your note a clear title and add as much detail as you like.
            </p>
            <div className="space-y-2 w-full">
              <label className="text-xs uppercase tracking-wide text-slate-400">
                Title
              </label>
              <input
                type="text"
                placeholder="Project ideas, meeting notes, shopping list..."
                className="px-4 py-3 w-full rounded-2xl bg-slate-950/70 border border-slate-800 text-slate-50 text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-400 transition-all"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2 w-full">
              <label className="text-xs uppercase tracking-wide text-slate-400">
                Details
              </label>
              <textarea
                className="px-4 py-3 w-full h-36 rounded-2xl bg-slate-950/70 border border-slate-800 text-slate-50 text-sm placeholder:text-slate-500 shadow-inner resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-400 transition-all"
                placeholder="Write down everything you want to remember..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400/80" />
                Tip: Pin important action items at the top.
              </div>
              <button
                type="submit"
                disabled={!isFormValid}
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-linear-to-br from-emerald-500 to-emerald-600 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-900/40 hover:from-emerald-400 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 focus:ring-emerald-500 transition-all"
              >
                Add note
              </button>
            </div>
          </form>
          <div className="lg:w-1/2 bg-slate-950/40 p-6 md:p-10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  Recent
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-white">
                  Notes
                </h1>
              </div>
              <span className="hidden sm:inline-flex px-4 py-1.5 rounded-full text-[12px] font-mono bg-slate-900/80 border border-slate-800 text-slate-200">
                {task.length.toString().padStart(2, '0')} saved
              </span>
            </div>
            {formattedNotes.length === 0 ? (
              <div className="mt-10 rounded-3xl border border-dashed border-slate-800 bg-slate-950/40 p-10 text-center">
                <p className="text-lg font-semibold text-slate-200">
                  No notes yet
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  Start by adding your first idea on the left.
                </p>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-128 overflow-y-auto pr-1">
                {formattedNotes.map((elem, idx) => {
                  const theme = noteThemes[idx % noteThemes.length]
                  return (
                    <div
                      key={elem.id}
                      className={`relative rounded-3xl border bg-linear-to-br ${theme} shadow-lg shadow-black/20 p-5 flex flex-col gap-4`}
                    >
                      <div className="space-y-2">
                        <p className="text-[11px] uppercase tracking-wide text-slate-500/80">
                          {elem.createdAt
                            ? new Intl.DateTimeFormat('en', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              }).format(new Date(elem.createdAt))
                            : 'Just now'}
                        </p>
                        <h3 className="leading-snug text-lg font-bold text-balance">
                          {elem.title}
                        </h3>
                        <p className="text-sm text-slate-200/80 leading-relaxed line-clamp-4">
                          {elem.details}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => deleteNote(elem.id)}
                          className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold rounded-full bg-white/80 text-rose-600 hover:bg-white"
                        >
                          Delete
                        </button>
                        <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500/80">
                          Swipe to pin
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App