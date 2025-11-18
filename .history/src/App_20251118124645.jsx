import React, { useState } from 'react'

const palettePresets = {
  slayer: {
    name: 'Hashira Ember',
    badgeLabel: 'Hashira Ember',
    tagline: 'Layer breathing forms with ember gradients and sakura sparks.',
    pageBg: 'bg-linear-to-br from-[#08030b] via-[#15030c] to-[#040106]',
    glows: [
      "absolute inset-0 opacity-30 blur-3xl bg-[radial-gradient(circle_at_20%_20%,rgba(248,113,113,0.4),transparent_55%)]",
      "absolute inset-0 opacity-20 blur-3xl bg-[radial-gradient(circle_at_80%_10%,rgba(251,191,36,0.25),transparent_60%)]",
      "absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.07),transparent_65%)]",
      "absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1900&q=80')] opacity-[0.08] mix-blend-screen"
    ],
    shellBg: 'bg-[#060309]/90 border border-[#2b1017]/60',
    topBarBg: 'bg-[#09030c]/80 border-b border-[#2a1016]/70',
    formBg: 'bg-[#0a050b]/85',
    noteBg: 'bg-[#08030a]/85',
    badgeColor: 'text-rose-200/80',
    statusPill: 'bg-rose-900/60 text-rose-100',
    pulseColor: 'bg-rose-400',
    countBadge: 'bg-rose-900/40 border border-rose-800/50 text-rose-100',
    inputBg: 'bg-white/5 border border-white/15',
    focusRing: 'focus:ring-rose-400/70 focus:border-rose-300',
    hintDot: 'bg-rose-400/80',
    ctaGradient: 'from-rose-500 to-amber-400',
    ctaHover: 'hover:from-rose-400 hover:to-amber-300',
    ctaShadow: 'shadow-rose-900/40',
    ctaText: 'text-slate-950',
    ctaFocusRing: 'focus:ring-rose-400 focus:ring-offset-[#15040b]',
    emptyBg: 'bg-[#16040c]/60 border border-rose-900/30',
    noteOverlays: [
      "pointer-events-none absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_80%_20%,rgba(251,113,133,0.35),transparent_55%)]",
      "pointer-events-none absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_10%_85%,rgba(255,214,102,0.25),transparent_55%)]"
    ],
    noteTitle: 'Flame Ledger',
    deleteButton: 'bg-white/85 text-rose-700 hover:bg-white',
    noteThemes: [
      'from-[#24060a] via-[#4c0d15] to-[#120205] border-[#fb7185]/40 text-[#ffe4e6]',
      'from-[#0d1c1f] via-[#0f2d33] to-[#051014] border-[#67e8f9]/35 text-[#d9fcff]',
      'from-[#1a0511] via-[#3c1227] to-[#13020e] border-[#f472b6]/40 text-[#ffe4f7]',
      'from-[#11060f] via-[#301221] to-[#0a0208] border-[#fb923c]/35 text-[#ffeadd]',
      'from-[#1a0b13] via-[#3a1424] to-[#0d0206] border-[#facc15]/30 text-[#fff7d6]'
    ],
    vibeLabels: ['Breath Form', 'Sakura Ember', 'Flame Seal', 'Hashira Script', 'Sun Halo']
  },
  arcane: {
    name: 'Arcane Neon',
    badgeLabel: 'Arcane Neon',
    tagline: 'Harness Hextech schematics under Piltover neon and Zaun haze.',
    pageBg: 'bg-linear-to-br from-[#020616] via-[#050b24] to-[#01020a]',
    glows: [
      "absolute inset-0 opacity-25 blur-3xl bg-[radial-gradient(circle_at_25%_25%,rgba(56,189,248,0.4),transparent_55%)]",
      "absolute inset-0 opacity-25 blur-3xl bg-[radial-gradient(circle_at_80%_15%,rgba(168,85,247,0.35),transparent_55%)]",
      "absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06),transparent_65%)]",
      "absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1900&q=80')] opacity-[0.08] mix-blend-screen"
    ],
    shellBg: 'bg-[#040714]/85 border border-[#122340]/60',
    topBarBg: 'bg-[#050b1d]/80 border-b border-[#133050]/60',
    formBg: 'bg-[#060c1f]/85',
    noteBg: 'bg-[#040919]/85',
    badgeColor: 'text-cyan-200/80',
    statusPill: 'bg-sky-900/50 text-sky-200',
    pulseColor: 'bg-cyan-300',
    countBadge: 'bg-slate-900/60 border border-slate-800 text-slate-100',
    inputBg: 'bg-white/5 border border-white/10',
    focusRing: 'focus:ring-cyan-400/70 focus:border-cyan-300',
    hintDot: 'bg-cyan-300/80',
    ctaGradient: 'from-cyan-400 to-sky-500',
    ctaHover: 'hover:from-cyan-300 hover:to-sky-400',
    ctaShadow: 'shadow-cyan-900/40',
    ctaText: 'text-slate-900',
    ctaFocusRing: 'focus:ring-cyan-400 focus:ring-offset-[#050b1a]',
    emptyBg: 'bg-[#050b1c]/55 border border-slate-800/70',
    noteOverlays: [
      "pointer-events-none absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_85%_20%,rgba(59,130,246,0.35),transparent_55%)]",
      "pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_10%_80%,rgba(165,180,252,0.35),transparent_55%)]"
    ],
    noteTitle: 'Hexcore Archive',
    deleteButton: 'bg-white/85 text-sky-700 hover:bg-white',
    noteThemes: [
      'from-[#071628] via-[#0f2744] to-[#030912] border-[#38bdf8]/35 text-[#e0f2ff]',
      'from-[#100624] via-[#2b0f4d] to-[#050312] border-[#c084fc]/40 text-[#f5e1ff]',
      'from-[#011b29] via-[#073952] to-[#02131f] border-[#5eead4]/40 text-[#d9fffb]',
      'from-[#0b0f2c] via-[#1c2560] to-[#06091a] border-[#818cf8]/40 text-[#eef0ff]',
      'from-[#041920] via-[#0f2c33] to-[#010a0d] border-[#67e8f9]/35 text-[#dffcff]'
    ],
    vibeLabels: ['Hex Pulse', 'Zaun Bloom', 'Runic Coil', 'Piltover Codex', 'Arcane Bloom']
  }
}

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
  const [activePalette, setActivePalette] = useState('slayer')

  const isFormValid = title.trim().length > 0 && details.trim().length > 0
  const currentPalette = palettePresets[activePalette]
  const noteThemes = currentPalette.noteThemes
  const vibeLabels = currentPalette.vibeLabels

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
    <div
      className={`min-h-screen relative overflow-hidden text-slate-50 flex items-center justify-center px-4 py-8 ${currentPalette.pageBg}`}
    >
      {currentPalette.glows.map((glowClass, idx) => (
        <div key={`${activePalette}-glow-${idx}`} className={glowClass} />
      ))}
      <div className={`relative w-full max-w-6xl rounded-[2.25rem] shadow-[0_40px_140px_rgba(0,0,0,0.85)] backdrop-blur-2xl overflow-hidden ${currentPalette.shellBg}`}>
        {/* Top bar */}
        <div className={`flex flex-wrap gap-6 items-center justify-between px-8 py-6 ${currentPalette.topBarBg}`}>
          <div className="space-y-1">
            <div className={`text-[11px] uppercase tracking-[0.5em] ${currentPalette.badgeColor}`}>
              {currentPalette.badgeLabel}
            </div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Nexus Codex
            </h1>
            <p className="text-sm text-slate-400 mt-1">{currentPalette.tagline}</p>
          </div>
          <div className="flex flex-col items-end gap-3 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-3 justify-end">
              <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-semibold ${currentPalette.statusPill}`}>
                <span className={`inline-flex h-2 w-2 rounded-full ${currentPalette.pulseColor} animate-pulse`} />
                Auto-sync ready
              </span>
              <span className={`hidden sm:inline-flex px-3 py-1 rounded-full text-[11px] uppercase tracking-wide font-semibold ${currentPalette.countBadge}`}>
                {task.length} {task.length === 1 ? 'note' : 'notes'}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              {Object.entries(palettePresets).map(([key, palette]) => (
                <button
                  type="button"
                  key={key}
                  onClick={() => setActivePalette(key)}
                  className={`px-3 py-1.5 rounded-full border text-[11px] uppercase tracking-wide transition ${
                    activePalette === key
                      ? 'bg-white/10 text-white border-white/60'
                      : 'text-white/50 border-white/10 hover:border-white/30'
                  }`}
                >
                  {palette.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:flex divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          {/* Form section */}
          <form onSubmit={submithandler} className={`flex flex-col gap-5 lg:w-1/2 p-6 md:p-8 ${currentPalette.formBg}`}>
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight">Forge a new entry</h2>
            <p className="text-sm text-slate-400 mb-2">
              Blend breathing forms with hextech schematics—capture every detail.
            </p>
            <div className="space-y-2 w-full">
              <label className="text-xs uppercase tracking-wide text-slate-400">Title</label>
              <input
                type="text"
                placeholder="Moon Breathing study, Jinx gadget notes..."
                className={`px-4 py-3 w-full rounded-2xl text-slate-50 text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:ring-2 transition-all ${currentPalette.inputBg} ${currentPalette.focusRing}`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2 w-full">
              <label className="text-xs uppercase tracking-wide text-slate-400">Details</label>
              <textarea
                className={`px-4 py-3 w-full h-36 rounded-2xl text-slate-50 text-sm placeholder:text-slate-500 shadow-inner resize-none focus:outline-none focus:ring-2 transition-all ${currentPalette.inputBg} ${currentPalette.focusRing}`}
                placeholder="Describe the breathing sequence or outline shimmer research..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span className={`inline-flex h-2 w-2 rounded-full ${currentPalette.hintDot}`} />
                Tip: Tag combos like &quot;Hashira&quot; or &quot;Hexcore&quot; for quick scans.
              </div>
              <button
                type="submit"
                disabled={!isFormValid}
                className={`inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-linear-to-br text-sm font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all ${currentPalette.ctaGradient} ${currentPalette.ctaHover} ${currentPalette.ctaShadow} ${currentPalette.ctaText} ${currentPalette.ctaFocusRing}`}
              >
                Imprint memory
              </button>
            </div>
          </form>

          <div className={`lg:w-1/2 p-6 md:p-10 relative overflow-hidden ${currentPalette.noteBg}`}>
            {currentPalette.noteOverlays.map((overlayClass, idx) => (
              <div key={`${activePalette}-overlay-${idx}`} className={overlayClass} />
            ))}
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Chronicle</p>
                  <h1 className="text-3xl font-bold tracking-tight text-white">{currentPalette.noteTitle}</h1>
                </div>
                <span className={`hidden sm:inline-flex px-4 py-1.5 rounded-full text-[12px] font-mono ${currentPalette.countBadge}`}>
                  {task.length.toString().padStart(2, '0')} saved
                </span>
              </div>
              {formattedNotes.length === 0 ? (
                <div className={`mt-10 rounded-3xl border border-dashed p-10 text-center ${currentPalette.emptyBg}`}>
                  <p className="text-lg font-semibold text-slate-200">No notes yet</p>
                  <p className="text-sm text-slate-500 mt-2">Start by adding your first idea on the left.</p>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-128 overflow-y-auto pr-1">
                  {formattedNotes.map((elem, idx) => {
                    const theme = noteThemes[idx % noteThemes.length]
                    const vibe = vibeLabels[idx % vibeLabels.length]

                    return (
                      <div
                        key={elem.id}
                        className={`relative rounded-3xl border bg-linear-to-br ${theme} shadow-lg shadow-black/25 p-5 flex flex-col gap-4`}
                      >
                        <div className="space-y-2">
                          <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/80">
                            <span className="h-0.5 w-6 bg-white/50 rounded-full" />
                            {vibe}
                          </span>
                          <p className="text-[11px] uppercase tracking-wide text-white/60">
                            {elem.createdAt
                              ? new Intl.DateTimeFormat('en', {
                                  month: 'short',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                }).format(new Date(elem.createdAt))
                              : 'Just now'}
                          </p>
                          <h3 className="leading-snug text-lg font-bold text-balance">{elem.title}</h3>
                          <p className="text-sm text-white/80 leading-relaxed line-clamp-4">{elem.details}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => deleteNote(elem.id)}
                            className={`inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold rounded-full ${currentPalette.deleteButton}`}
                          >
                            Delete
                          </button>
                          <span className="text-[10px] font-semibold uppercase tracking-wide text-white/70">Channel focus</span>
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