import express from 'express'
import { getNotes, logActivity, removeNote, saveNote } from '../db.js'

const router = express.Router()

router.get('/', (req, res) => {
  try {
    const notes = getNotes(req.user.id)
    res.json({ notes })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/', (req, res) => {
  const { title, details, tags = [], mediaUrl, mediaType, palette } = req.body

  if (!title || !details) {
    return res.status(400).json({ error: 'Title and details are required' })
  }

  try {
    const noteId = saveNote(req.user.id, {
      title: title.trim(),
      details: details.trim(),
      tags: Array.isArray(tags) ? tags : [],
      mediaUrl: mediaUrl?.trim() || null,
      mediaType: mediaUrl ? mediaType || 'image' : null,
      palette: palette || null
    })

    logActivity(req.user.id, {
      noteId,
      action: 'created',
      metadata: { title, tags }
    })

    const notes = getNotes(req.user.id)
    res.status(201).json({ noteId, notes })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.delete('/:id', (req, res) => {
  const { id } = req.params

  try {
    const success = removeNote(req.user.id, id)
    if (!success) {
      return res.status(404).json({ error: 'Note not found' })
    }

    logActivity(req.user.id, {
      noteId: id,
      action: 'deleted',
      metadata: {}
    })

    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

