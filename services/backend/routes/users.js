import express from 'express'
import db from '../lib/db.js'
const router = express.Router()

router.get('/:id', async (req, res) => {
    res.json({response: true})
})

export default router
