import express from 'express'
import db from '../lib/db.ts'
const router = express.Router()

router.get('/:id', async (req, res) => {
    res.json({response: true})
})

export default router
