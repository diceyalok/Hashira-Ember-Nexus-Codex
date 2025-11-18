import React, { useState } from 'react'

const noteThemes = [
  'from-[#0f1c24] via-[#123640] to-[#091218] border-[#4dd0e1]/40 text-[#d8ffff]',
  'from-[#1b0f24] via-[#3b1735] to-[#0c030f] border-[#f472b6]/40 text-[#ffe4f7]',
  'from-[#1d0e0e] via-[#311010] to-[#090101] border-[#f87171]/40 text-[#ffe5e5]',
  'from-[#101726] via-[#1e2f52] to-[#0b1021] border-[#93c5fd]/40 text-[#dbeafe]',
  'from-[#231437] via-[#3c2856] to-[#12091f] border-[#c084fc]/40 text-[#f4e8ff]'
]

const vibeLabels = ['Breath Form', 'Hextech Rune', 'Flame Seal', 'Piltover Codex', 'Arcane Bloom']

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
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#040510] via-[#050b17] to-[#020106] text-slate-50 flex items-center justify-center px-4 py-8">
      <div className="absolute inset-0 opacity-30 blur-3xl bg-[radial-gradient(circle_at_20%_20%,rgba(64,224,208,0.35),transparent_55%)]" />
      <div className="absolute inset-0 opacity-30 blur-3xl bg-[radial-gradient(circle_at_80%_10%,rgba(247,37,133,0.35),transparent_55%)]" />
      <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_65%)]" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1900&q=80')] opacity-[0.08] mix-blend-screen" />
      <div className="relative w-full max-w-6xl rounded-[2.25rem] bg-slate-950/80 border border-slate-900 shadow-[0_40px_140px_rgba(0,0,0,0.85)] backdrop-blur-2xl overflow-hidden">
        {/* Top bar */}
        <div className="flex flex-wrap gap-6 items-center justify-between px-8 py-6 border-b border-slate-800/80 bg-slate-950/80">
          <div className="space-y-1">
            <div className="text-[11px] uppercase tracking-[0.5em] text-emerald-300/70">
              Demon x Arcane
            </div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Nexus Codex
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Channel Slayer discipline with Arcane flair in a single vault.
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
            className="flex flex-col gap-5 lg:w-1/2 p-6 md:p-8 bg-slate-950/70"
          >
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
              Forge a new entry
            </h2>
            <p className="text-sm text-slate-400 mb-2">
              Blend breathing forms with hextech schematics—capture every detail.
            </p>
            <div className="space-y-2 w-full">
              <label className="text-xs uppercase tracking-wide text-slate-400">
                Title
              </label>
              <input
                type="text"
                placeholder="Moon Breathing study, Jinx gadget notes..."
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
                placeholder="Describe the breathing sequence or outline shimmer research..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400/80" />
                Tip: Tag combos like &quot;Hashira&quot; or &quot;Hexcore&quot; for quick scans.
              </div>
              <button
                type="submit"
                disabled={!isFormValid}
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-linear-to-br from-emerald-500 to-emerald-600 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-900/40 hover:from-emerald-400 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 focus:ring-emerald-500 transition-all"
              >
                Imprint memory
              </button>
            </div>
          </form>
          <div className="lg:w-1/2 bg-slate-950/60 p-6 md:p-10 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_20%,rgba(120,40,200,0.35),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_10%_80%,rgba(0,255,191,0.3),transparent_60%)]" />
            <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                    Chronicle
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-white">
                    Dual Realms Deck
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
                    const vibe = vibeLabels[idx % vibeLabels.length]
                  return (
                    <div
                      key={elem.id}
                      className={`relative rounded-3xl border bg-linear-to-br ${theme} shadow-lg shadow-black/20 p-5 flex flex-col gap-4`}
                    >
                      <div className="space-y-2">
                          <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/80">
                            <span className="h-0.5 w-6 bg-white/50 rounded-full" />
                            {vibe}
                          </span>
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
                            Channel focus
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
    </div>
  )
}

export default App