import express from 'express'
import db from '../lib/db.js'
const router = express.Router()

router.get('/:num', async (req, res) => {
    const { rows } = await db.query('SELECT $1 AS health', [req.params.num])
    res.json(rows[0])
})

export default router