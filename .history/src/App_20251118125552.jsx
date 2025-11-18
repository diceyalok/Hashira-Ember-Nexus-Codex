import React, { useEffect, useState } from 'react'
import palettePresets from './constants/palettePresets'
import TopBar from './components/TopBar'
import NoteForm from './components/NoteForm'
import NotesPanel from './components/NotesPanel'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
  const [tagsInput, setTagsInput] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [activePalette, setActivePalette] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('activePalette') || 'slayer'
    }
    return 'slayer'
  })

  const isFormValid = title.trim().length > 0 && details.trim().length > 0
  const currentPalette = palettePresets[activePalette]
  const noteThemes = currentPalette.noteThemes
  const vibeLabels = currentPalette.vibeLabels

  const submithandler = (e) => {
    e.preventDefault()
    if (!isFormValid) return

    const parsedTags = tagsInput
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag, idx, arr) => tag.length > 0 && arr.indexOf(tag) === idx)

    const newNote = {
      id: crypto.randomUUID(),
      title: title.trim(),
      details: details.trim(),
      createdAt: new Date(),
      tags: parsedTags
    }

    setTask((prev) => [...prev, newNote])
    setTitle('')
    setDetails('')
    setTagsInput('')
  }

  const deleteNote = (noteId) => {
    setTask((prev) => prev.filter((note) => note.id !== noteId))
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('activePalette', activePalette)
    }
  }, [activePalette])

  const formattedNotes = [...task].reverse()
  const allTags = Array.from(new Set(formattedNotes.flatMap((note) => note.tags || [])))
  const filteredNotes =
    selectedTags.length === 0
      ? formattedNotes
      : formattedNotes.filter((note) =>
          selectedTags.every((activeTag) => (note.tags || []).includes(activeTag))
        )

  const handlePaletteChange = (key) => {
    setActivePalette(key)
  }

  const handleTagToggle = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const handleClearFilters = () => setSelectedTags([])

  return (
    <div
      className={`min-h-screen relative overflow-hidden text-slate-50 flex items-center justify-center px-4 py-8 ${currentPalette.pageBg}`}
    >
      {currentPalette.glows.map((glowClass, idx) => (
        <div key={`${activePalette}-glow-${idx}`} className={glowClass} />
      ))}
      <div className={`relative w-full max-w-6xl rounded-[2.25rem] shadow-[0_40px_140px_rgba(0,0,0,0.85)] backdrop-blur-2xl overflow-hidden ${currentPalette.shellBg}`}>
        {/* Top bar */}
        <TopBar
          currentPalette={currentPalette}
          taskCount={task.length}
          activePalette={activePalette}
          onPaletteChange={handlePaletteChange}
          paletteOptions={palettePresets}
        />

        <div className="lg:flex divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          <NoteForm
            currentPalette={currentPalette}
            title={title}
            details={details}
            tagsInput={tagsInput}
            isFormValid={isFormValid}
            onTitleChange={(e) => setTitle(e.target.value)}
            onDetailsChange={(e) => setDetails(e.target.value)}
            onTagsChange={(e) => setTagsInput(e.target.value)}
            onSubmit={submithandler}
          />
          <NotesPanel
            currentPalette={currentPalette}
            notes={filteredNotes}
            noteThemes={noteThemes}
            vibeLabels={vibeLabels}
            availableTags={allTags}
            selectedTags={selectedTags}
            onToggleTag={handleTagToggle}
            onClearFilters={handleClearFilters}
            onDelete={deleteNote}
          />
        </div>
      </div>
    </div>
  )
}

export default App