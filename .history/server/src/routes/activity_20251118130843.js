import express from 'express'
import { getActivity } from '../db.js'

const router = express.Router()

router.get('/', (req, res) => {
  const limit = Math.min(50, Number(req.query.limit) || 20)
  try {
    const activity = getActivity(req.user.id, limit)
    res.json({ activity })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

