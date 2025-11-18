import express from 'express'
import { getPalettePreference, savePalettePreference } from '../db.js'

const router = express.Router()

router.get('/palette', (req, res) => {
  try {
    const palette = getPalettePreference(req.user.id)
    res.json({ palette })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.put('/palette', (req, res) => {
  const { palette } = req.body
  if (!palette) {
    return res.status(400).json({ error: 'Palette is required' })
  }

  try {
    savePalettePreference(req.user.id, palette)
    res.json({ palette })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

