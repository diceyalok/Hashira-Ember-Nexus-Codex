import React from 'react'

const NotesPanel = ({
  currentPalette,
  notes,
  noteThemes,
  vibeLabels,
  availableTags,
  selectedTags,
  onToggleTag,
  onClearFilters,
  onDelete,
  activityLog
}) => {
  return (
    <div className={`lg:w-1/2 p-6 md:p-10 relative overflow-hidden ${currentPalette.noteBg}`}>
      {currentPalette.noteOverlays.map((overlayClass, idx) => (
        <div key={`overlay-${idx}`} className={overlayClass} />
      ))}
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Chronicle</p>
            <h1 className="text-3xl font-bold tracking-tight text-white">{currentPalette.noteTitle}</h1>
          </div>
          <span className={`hidden sm:inline-flex px-4 py-1.5 rounded-full text-[12px] font-mono ${currentPalette.countBadge}`}>
            {notes.length.toString().padStart(2, '0')} saved
          </span>
        </div>

        {availableTags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {availableTags.map((tag) => {
              const isActive = selectedTags.includes(tag)
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onToggleTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                    isActive
                      ? 'bg-white/15 text-white border-white/50'
                      : 'bg-white/5 text-white/70 border-white/20 hover:border-white/40'
                  }`}
                >
                  #{tag}
                </button>
              )
            })}
            {selectedTags.length > 0 && (
              <button
                type="button"
                onClick={onClearFilters}
                className="px-3 py-1.5 rounded-full text-xs font-semibold border border-white/20 text-white/70 hover:border-white/40"
              >
                Clear
              </button>
            )}
          </div>
        )}

        {notes.length === 0 ? (
          <div className={`mt-10 rounded-3xl border border-dashed p-10 text-center ${currentPalette.emptyBg}`}>
            <p className="text-lg font-semibold text-slate-200">No notes yet</p>
            <p className="text-sm text-slate-500 mt-2">Start by adding your first idea on the left.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-128 overflow-y-auto pr-1">
            {notes.map((note, idx) => {
              const theme = noteThemes[idx % noteThemes.length]
              const vibe = vibeLabels[idx % vibeLabels.length]

              return (
                <div
                  key={note.id}
                  className={`relative rounded-3xl border bg-linear-to-br ${theme} shadow-lg shadow-black/25 p-5 flex flex-col gap-4`}
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/80">
                      <span className="h-0.5 w-6 bg-white/50 rounded-full" />
                      {vibe}
                    </span>
                    <p className="text-[11px] uppercase tracking-wide text-white/60">
                      {note.createdAt
                        ? new Intl.DateTimeFormat('en', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          }).format(new Date(note.createdAt))
                        : 'Just now'}
                    </p>
                    <h3 className="leading-snug text-lg font-bold text-balance">{note.title}</h3>
                    <p className="text-sm text-white/80 leading-relaxed line-clamp-4">{note.details}</p>
                    {note.mediaUrl && note.mediaType === 'image' && (
                      <div className="mt-2 rounded-2xl overflow-hidden border border-white/20">
                        <img
                          src={note.mediaUrl}
                          alt={note.title}
                          className="w-full h-32 object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}
                    {note.mediaUrl && note.mediaType === 'audio' && (
                      <div className="mt-2">
                        <audio
                          controls
                          src={note.mediaUrl}
                          className="w-full rounded-xl bg-white/10"
                        >
                          Your browser does not support the audio element.
                        </audio>
                      </div>
                    )}
                    {note.tags && note.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {note.tags.map((tag) => (
                          <span
                            key={`${note.id}-${tag}`}
                            className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide bg-white/15 text-white/80 rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onDelete(note.id)}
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

        {activityLog.length > 0 && (
          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Activity Log</p>
            <div className="mt-4 max-h-56 overflow-y-auto pr-2 space-y-4">
              {activityLog.map((event, idx) => {
                const isLast = idx === activityLog.length - 1
                const isCreate = event.type === 'created'
                const markerColor = isCreate ? 'bg-emerald-300 border-emerald-100' : 'bg-rose-400 border-rose-100'
                return (
                  <div key={event.id} className="flex gap-3 items-start">
                    <div className="relative flex flex-col items-center">
                      <span
                        className={`w-3 h-3 rounded-full border ${markerColor}`}
                      />
                      {!isLast && (
                        <span className="w-px flex-1 bg-white/10 mt-1" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white font-semibold">
                        {isCreate ? 'Created' : 'Deleted'} “{event.noteTitle}”
                      </p>
                      <p className="text-xs text-white/60">
                        {new Intl.DateTimeFormat('en', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        }).format(new Date(event.timestamp))}
                      </p>
                      {event.tags && event.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {event.tags.map((tag) => (
                            <span
                              key={`${event.id}-${tag}`}
                              className="px-2 py-0.5 text-[10px] uppercase tracking-wide bg-white/10 text-white/70 rounded-full"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default NotesPanel

