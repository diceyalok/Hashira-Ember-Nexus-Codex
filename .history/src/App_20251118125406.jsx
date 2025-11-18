import React, { useEffect, useState } from 'react'
import palettePresets from './constants/palettePresets'
import TopBar from './components/TopBar'
import NoteForm from './components/NoteForm'
import NotesPanel from './components/NotesPanel'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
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

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('activePalette', activePalette)
    }
  }, [activePalette])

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
        <TopBar
          currentPalette={currentPalette}
          taskCount={task.length}
          activePalette={activePalette}
          onPaletteChange={setActivePalette}
          paletteOptions={palettePresets}
        />

        <div className="lg:flex divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          <NoteForm
            currentPalette={currentPalette}
            title={title}
            details={details}
            isFormValid={isFormValid}
            onTitleChange={(e) => setTitle(e.target.value)}
            onDetailsChange={(e) => setDetails(e.target.value)}
            onSubmit={submithandler}
          />
          <NotesPanel
            currentPalette={currentPalette}
            formattedNotes={formattedNotes}
            noteThemes={noteThemes}
            vibeLabels={vibeLabels}
            onDelete={deleteNote}
          />
        </div>
      </div>
    </div>
  )
}

export default App