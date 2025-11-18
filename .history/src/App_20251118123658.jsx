import React, { useState } from 'react'

const noteThemes = [
  'from-[#0c0d12] via-[#13141c] to-[#0c0d12] border-yellow-400/30 text-yellow-100',
  'from-[#0b0d11] via-[#14202e] to-[#0b0d11] border-cyan-400/20 text-cyan-100',
  'from-[#100c18] via-[#25162d] to-[#100c18] border-rose-400/20 text-rose-100',
  'from-[#0d0d0f] via-[#1c1f23] to-[#0d0d0f] border-slate-600 text-slate-200',
  'from-[#0d0b17] via-[#171431] to-[#0d0b17] border-purple-400/30 text-purple-100'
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
    <div className="min-h-screen bg-[#030309] text-slate-50 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1900&q=80')] bg-cover bg-center mix-blend-screen" />
      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/60 to-[#030309]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,225,138,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(13,28,51,0.4),transparent_55%)]" />
      <div className="relative w-full max-w-6xl rounded-[2.25rem] bg-[#05060c]/90 border border-[#1a1c25] shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl overflow-hidden">
        {/* Top bar */}
        <div className="flex flex-wrap gap-6 items-center justify-between px-8 py-5 border-b border-[#1f212c] bg-[#06070f]/90">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.4em] uppercase text-yellow-500/80">
              <span className="h-1 w-10 bg-linear-to-r from-yellow-500 to-transparent rounded-full" />
              Gotham Ops
            </div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-yellow-200">
              BatNotes Console
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Summon ideas straight from the shadows of Gotham.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/70 px-3 py-1 font-semibold text-yellow-400">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-yellow-400 animate-ping" />
              Signal linked
            </span>
            <span className="hidden sm:inline-flex text-slate-300 font-medium">
              {task.length} {task.length === 1 ? 'note' : 'notes'}
            </span>
          </div>
        </div>

        <div className="lg:flex divide-y lg:divide-y-0 lg:divide-x divide-[#1b1d28]">
          {/* Form section */}
          <form
            onSubmit={submithandler}
            className="flex flex-col gap-5 lg:w-1/2 p-6 md:p-8 bg-[#05060e]/80"
          >
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-yellow-200">
              Log a mission
            </h2>
            <p className="text-sm text-slate-400 mb-2">
              Title your intel and detail the situation before dawn breaks.
            </p>
            <div className="space-y-2 w-full">
              <label className="text-xs uppercase tracking-wide text-slate-400">
                Title
              </label>
              <input
                type="text"
                placeholder="Joker clue, patrol route, tech upgrade..."
                className="px-4 py-3 w-full rounded-2xl bg-[#070910]/80 border border-slate-800 text-slate-50 text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:ring-2 focus:ring-yellow-500/70 focus:border-yellow-400 transition-all"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2 w-full">
              <label className="text-xs uppercase tracking-wide text-slate-400">
                Details
              </label>
              <textarea
                className="px-4 py-3 w-full h-36 rounded-2xl bg-[#070910]/80 border border-slate-800 text-slate-50 text-sm placeholder:text-slate-500 shadow-inner resize-none focus:outline-none focus:ring-2 focus:ring-yellow-500/70 focus:border-yellow-400 transition-all"
                placeholder="Drop the intel: locations, allies, contingencies..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400/80" />
                Tip: Highlight suspects or gear codes for Alfred.
              </div>
              <button
                type="submit"
                disabled={!isFormValid}
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-linear-to-br from-yellow-500 via-amber-400 to-yellow-600 text-sm font-semibold text-black shadow-lg shadow-yellow-900/50 hover:from-yellow-400 hover:to-amber-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-yellow-500 transition-all"
              >
                Send the signal
              </button>
            </div>
          </form>
          <div className="lg:w-1/2 bg-[#05050b]/90 p-6 md:p-10 relative">
            <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_70%_-20%,rgba(255,221,87,0.35),transparent_55%)]" />
            <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  Watchlist
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-yellow-100">
                  Gotham Notes
                </h1>
              </div>
              <span className="hidden sm:inline-flex px-4 py-1.5 rounded-full text-[12px] font-mono bg-slate-900/80 border border-slate-800 text-slate-200">
                {task.length.toString().padStart(2, '0')} saved
              </span>
            </div>
            {formattedNotes.length === 0 ? (
              <div className="mt-10 rounded-3xl border border-dashed border-slate-800 bg-[#0a0b13]/70 p-10 text-center">
                <p className="text-lg font-semibold text-slate-200">
                  No signals yet
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  The city sleeps—for now. Log the first mission to begin.
                </p>
              </div>
            ) : (
              <div className="mt-8 relative">
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#05050b] via-[#05050b]/60 to-transparent" />
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-128 overflow-y-auto pr-1 no-scrollbar"
                  style={{
                    maskImage:
                      'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)'
                  }}
                >
                  {formattedNotes.map((elem, idx) => {
                    const theme = noteThemes[idx % noteThemes.length]
                    return (
                      <div
                        key={elem.id}
                        className={`relative rounded-3xl border bg-linear-to-br ${theme} shadow-2xl shadow-black/40 p-5 flex flex-col gap-4`}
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
                          <p className="text-sm text-slate-100/80 leading-relaxed line-clamp-4">
                            {elem.details}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => deleteNote(elem.id)}
                            className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold rounded-full bg-yellow-500 text-black hover:bg-yellow-400"
                          >
                            Delete
                          </button>
                          <span className="text-[10px] font-semibold uppercase tracking-wide text-yellow-200/70">
                            Bat-trace ready
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App