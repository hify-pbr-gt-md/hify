import { unlink } from 'fs/promises'
import path from 'path'
import express, { type NextFunction, type Request, type Response } from 'express'
import multer from 'multer'
import db from '../lib/db.ts'
import { requireAuth } from '../lib/auth.ts'
import { createHls, getDuration } from '../lib/hls.ts'

const router = express.Router()
const upload = multer({
  dest: path.join(import.meta.dirname, '../media/tmp'),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB
})

function requireArtist(req: Request, res: Response, next: NextFunction) {
  if (req.user?.role !== 'artist') return res.status(403).json({ error: 'Artists only' })
  next()
}

router.post('/', requireAuth, requireArtist, upload.single('audio'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Audio file required' })

  const { title, genre, license } = req.body
  if (!title || !genre || !license) {
    await unlink(req.file.path)
    return res.status(400).json({ error: 'Title, genre and license are required' })
  }

  let length
  try {
    length = await getDuration(req.file.path)
  } catch {
    await unlink(req.file.path)
    return res.status(400).json({ error: 'Not a valid audio file' })
  }

  let track: {id: number} | undefined
  try {
    const { rows } = await db.query<{ id: number }>(
        `INSERT INTO tracks (title, genre, license, visibility, length, "userId")
        VALUES ($1, $2, $3, 'draft', $4, $5) RETURNING id`,
        [title, genre, license, length, req.user!.id],
    )
    track = rows[0]
    await createHls(req.file.path, track?.id)
  } catch (err) {
    if(track) await db.query('DELETE FROM tracks WHERE id = $1', [track.id])
    console.error(err)
    return res.status(500).json({ error: 'Could not process the audio' })
  } finally {
    await unlink(req.file.path)
  }

  res.status(201).json(track)
})

export default router