import React, { useEffect, useRef, useState } from 'react'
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
  const [mediaUrl, setMediaUrl] = useState('')
  const [mediaType, setMediaType] = useState('image')
  const [activityLog, setActivityLog] = useState([])
  const titleInputRef = useRef(null)
  const formRef = useRef(null)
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
      tags: parsedTags,
      mediaUrl: mediaUrl.trim(),
      mediaType: mediaUrl.trim() ? mediaType : null
    }

    setTask((prev) => [...prev, newNote])
    setTitle('')
    setDetails('')
    setTagsInput('')
    setMediaUrl('')

    setActivityLog((prev) =>
      [
        {
          id: crypto.randomUUID(),
          type: 'created',
          noteTitle: newNote.title,
          timestamp: new Date(),
          tags: parsedTags
        },
        ...prev
      ].slice(0, 20)
    )
  }

  const deleteNote = (noteId) => {
    const noteToDelete = task.find((note) => note.id === noteId)
    setTask((prev) => prev.filter((note) => note.id !== noteId))

    if (noteToDelete) {
      setActivityLog((prev) =>
        [
          {
            id: crypto.randomUUID(),
            type: 'deleted',
            noteTitle: noteToDelete.title,
            timestamp: new Date(),
            tags: noteToDelete.tags || []
          },
          ...prev
        ].slice(0, 20)
      )
    }
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('activePalette', activePalette)
    }
  }, [activePalette])

  useEffect(() => {
    const handleKeyDown = (event) => {
      const ctrlOrCmd = event.ctrlKey || event.metaKey
      if (!ctrlOrCmd) return

      if (event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (titleInputRef.current) {
          titleInputRef.current.focus()
          titleInputRef.current.select()
        }
      }

      if (event.key === 'Enter') {
        event.preventDefault()
        if (formRef.current) {
          if (typeof formRef.current.requestSubmit === 'function') {
            formRef.current.requestSubmit()
          } else {
            formRef.current.dispatchEvent(
              new Event('submit', { bubbles: true, cancelable: true })
            )
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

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
            mediaUrl={mediaUrl}
            mediaType={mediaType}
            titleRef={titleInputRef}
            formRef={formRef}
            isFormValid={isFormValid}
            onTitleChange={(e) => setTitle(e.target.value)}
            onDetailsChange={(e) => setDetails(e.target.value)}
            onTagsChange={(e) => setTagsInput(e.target.value)}
            onMediaUrlChange={(e) => setMediaUrl(e.target.value)}
            onMediaTypeChange={setMediaType}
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
            activityLog={activityLog}
          />
        </div>
      </div>
    </div>
  )
}

export default App