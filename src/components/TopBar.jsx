import React from 'react'

const TopBar = ({ currentPalette, taskCount, activePalette, onPaletteChange, paletteOptions }) => {
  return (
    <div className={`flex flex-wrap gap-6 items-center justify-between px-8 py-6 ${currentPalette.topBarBg}`}>
      <div className="space-y-1">
        <div className={`text-[11px] uppercase tracking-[0.5em] ${currentPalette.badgeColor}`}>
          {currentPalette.badgeLabel}
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">Nexus Codex</h1>
        <p className="text-sm text-slate-400 mt-1">{currentPalette.tagline}</p>
      </div>
      <div className="flex flex-col items-end gap-3 text-xs text-slate-400">
        <div className="flex flex-wrap items-center gap-3 justify-end">
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-semibold ${currentPalette.statusPill}`}>
            <span className={`inline-flex h-2 w-2 rounded-full ${currentPalette.pulseColor} animate-pulse`} />
            Auto-sync ready
          </span>
          <span className={`hidden sm:inline-flex px-3 py-1 rounded-full text-[11px] uppercase tracking-wide font-semibold ${currentPalette.countBadge}`}>
            {taskCount} {taskCount === 1 ? 'note' : 'notes'}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {Object.entries(paletteOptions).map(([key, palette]) => (
            <button
              type="button"
              key={key}
              onClick={() => onPaletteChange(key)}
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
  )
}

export default TopBar

