import express from 'express'
import { findOrCreateUser, getPalettePreference } from '../db.js'
import { issueToken } from '../utils/tokens.js'

const router = express.Router()

router.post('/login', (req, res) => {
  const { username } = req.body

  if (!username || typeof username !== 'string') {
    return res.status(400).json({ error: 'Username is required' })
  }

  try {
    const user = findOrCreateUser(username)
    const token = issueToken(user)
    const palette = getPalettePreference(user.id)

    return res.json({
      token,
      user: {
        id: user.id,
        username: user.username
      },
      preferences: {
        palette
      }
    })
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
})

export default router

