import React from 'react'

const NoteForm = ({
  currentPalette,
  title,
  details,
  tagsInput,
  mediaUrl,
  mediaType,
  titleRef,
  formRef,
  isFormValid,
  onTitleChange,
  onDetailsChange,
  onTagsChange,
  onMediaUrlChange,
  onMediaTypeChange,
  onSubmit
}) => {
  return (
    <form
      onSubmit={onSubmit}
      ref={formRef}
      className={`flex flex-col gap-5 lg:w-1/2 p-6 md:p-8 ${currentPalette.formBg}`}
    >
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
          ref={titleRef}
          onChange={onTitleChange}
        />
      </div>

      <div className="space-y-2 w-full">
        <label className="text-xs uppercase tracking-wide text-slate-400">Attachment</label>
        <div className="flex gap-3 flex-col sm:flex-row">
          <input
            type="text"
            placeholder="Paste an image or audio URL (optional)"
            className={`flex-1 px-4 py-3 rounded-2xl text-slate-50 text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:ring-2 transition-all ${currentPalette.inputBg} ${currentPalette.focusRing}`}
            value={mediaUrl}
            onChange={onMediaUrlChange}
          />
          <select
            value={mediaType}
            onChange={(e) => onMediaTypeChange(e.target.value)}
            className={`px-4 py-3 rounded-2xl text-slate-50 text-sm bg-transparent shadow-inner focus:outline-none focus:ring-2 transition-all ${currentPalette.inputBg} ${currentPalette.focusRing}`}
          >
            <option value="image" className="text-black">
              Image
            </option>
            <option value="audio" className="text-black">
              Audio
            </option>
          </select>
        </div>
        <p className="text-[11px] text-slate-500">
          Attach concept art or audio cues to make each note more immersive.
        </p>
      </div>

      <div className="space-y-2 w-full">
        <label className="text-xs uppercase tracking-wide text-slate-400">Tags</label>
        <input
          type="text"
          placeholder="e.g., Hashira, Hextech, Strategy"
          className={`px-4 py-3 w-full rounded-2xl text-slate-50 text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:ring-2 transition-all ${currentPalette.inputBg} ${currentPalette.focusRing}`}
          value={tagsInput}
          onChange={onTagsChange}
        />
        <p className="text-[11px] text-slate-500">
          Separate tags with commas to build quick filters.
        </p>
      </div>

      <div className="space-y-2 w-full">
        <label className="text-xs uppercase tracking-wide text-slate-400">Details</label>
        <textarea
          className={`px-4 py-3 w-full h-36 rounded-2xl text-slate-50 text-sm placeholder:text-slate-500 shadow-inner resize-none focus:outline-none focus:ring-2 transition-all ${currentPalette.inputBg} ${currentPalette.focusRing}`}
          placeholder="Describe the breathing sequence or outline shimmer research..."
          value={details}
          onChange={onDetailsChange}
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
  )
}

export default NoteForm

