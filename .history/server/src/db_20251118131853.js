import Database from 'better-sqlite3'
import fs from 'fs'
import path from 'path'
import { nanoid } from 'nanoid'

const dataDir = path.resolve('server', 'data')
fs.mkdirSync(dataDir, { recursive: true })

const dbPath = path.join(dataDir, 'app.db')
const db = new Database(dbPath)
db.pragma('journal_mode = WAL')

const runMigrations = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      details TEXT NOT NULL,
      media_url TEXT,
      media_type TEXT,
      palette TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS tags (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL
    );

    CREATE TABLE IF NOT EXISTS note_tags (
      note_id TEXT NOT NULL,
      tag_id INTEGER NOT NULL,
      PRIMARY KEY (note_id, tag_id),
      FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE,
      FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS activities (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      note_id TEXT,
      action TEXT NOT NULL,
      created_at TEXT NOT NULL,
      metadata TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS preferences (
      user_id TEXT PRIMARY KEY,
      palette TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `)
}

runMigrations()

const getUserByUsername = db.prepare('SELECT * FROM users WHERE username = ?')
const insertUser = db.prepare('INSERT INTO users (id, username, created_at) VALUES (?, ?, ?)')

export const findOrCreateUser = (username) => {
  const normalized = username.trim().toLowerCase()
  if (!normalized) {
    throw new Error('Username is required')
  }
  let user = getUserByUsername.get(normalized)
  if (!user) {
    const id = nanoid()
    const createdAt = new Date().toISOString()
    insertUser.run(id, normalized, createdAt)
    user = { id, username: normalized, created_at: createdAt }
  }
  return user
}

const insertNoteStmt = db.prepare(`
  INSERT INTO notes (id, user_id, title, details, media_url, media_type, palette, created_at)
  VALUES (@id, @user_id, @title, @details, @media_url, @media_type, @palette, @created_at)
`)

const deleteNoteStmt = db.prepare('DELETE FROM notes WHERE id = ? AND user_id = ?')

const selectNotesStmt = db.prepare(`
  SELECT n.*, GROUP_CONCAT(t.name, ',') AS tags
  FROM notes n
  LEFT JOIN note_tags nt ON nt.note_id = n.id
  LEFT JOIN tags t ON t.id = nt.tag_id
  WHERE n.user_id = ?
  GROUP BY n.id
  ORDER BY n.created_at DESC
`)

const insertTagStmt = db.prepare('INSERT OR IGNORE INTO tags (name) VALUES (?)')
const selectTagStmt = db.prepare('SELECT id FROM tags WHERE name = ?')
const linkTagStmt = db.prepare('INSERT OR IGNORE INTO note_tags (note_id, tag_id) VALUES (?, ?)')
const unlinkTagsStmt = db.prepare('DELETE FROM note_tags WHERE note_id = ?')

export const saveNote = (userId, note) => {
  const noteId = note.id || nanoid()
  const createdAt = note.created_at || new Date().toISOString()

  insertNoteStmt.run({
    id: noteId,
    user_id: userId,
    title: note.title,
    details: note.details,
    media_url: note.mediaUrl || null,
    media_type: note.mediaType || null,
    palette: note.palette || null,
    created_at: createdAt
  })

  unlinkTagsStmt.run(noteId)
  ;(note.tags || []).forEach((tag) => {
    const normalized = tag.trim().toLowerCase()
    if (!normalized) return
    insertTagStmt.run(normalized)
    const tagRow = selectTagStmt.get(normalized)
    linkTagStmt.run(noteId, tagRow.id)
  })

  return noteId
}

export const getNotes = (userId) => {
  const rows = selectNotesStmt.all(userId)
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    details: row.details,
    mediaUrl: row.media_url,
    mediaType: row.media_type,
    palette: row.palette,
    createdAt: row.created_at,
    tags: row.tags ? row.tags.split(',').filter(Boolean) : []
  }))
}

export const removeNote = (userId, noteId) => {
  const info = deleteNoteStmt.run(noteId, userId)
  return info.changes > 0
}

const insertActivityStmt = db.prepare(`
  INSERT INTO activities (id, user_id, note_id, action, created_at, metadata)
  VALUES (@id, @user_id, @note_id, @action, @created_at, @metadata)
`)

const selectActivityStmt = db.prepare(`
  SELECT * FROM activities
  WHERE user_id = ?
  ORDER BY created_at DESC
  LIMIT ?
`)

export const logActivity = (userId, { noteId = null, action, metadata = {} }) => {
  insertActivityStmt.run({
    id: nanoid(),
    user_id: userId,
    note_id: noteId,
    action,
    created_at: new Date().toISOString(),
    metadata: JSON.stringify(metadata)
  })
}

export const getActivity = (userId, limit = 20) => {
  return selectActivityStmt.all(userId, limit).map((row) => ({
    id: row.id,
    noteId: row.note_id,
    action: row.action,
    createdAt: row.created_at,
    metadata: row.metadata ? JSON.parse(row.metadata) : {}
  }))
}

const upsertPreferenceStmt = db.prepare(`
  INSERT INTO preferences (user_id, palette, updated_at)
  VALUES (@user_id, @palette, @updated_at)
  ON CONFLICT(user_id) DO UPDATE SET palette = excluded.palette, updated_at = excluded.updated_at
`)

const getPreferenceStmt = db.prepare('SELECT palette FROM preferences WHERE user_id = ?')

export const savePalettePreference = (userId, palette) => {
  upsertPreferenceStmt.run({
    user_id: userId,
    palette,
    updated_at: new Date().toISOString()
  })
}

export const getPalettePreference = (userId) => {
  const row = getPreferenceStmt.get(userId)
  return row ? row.palette : null
}

