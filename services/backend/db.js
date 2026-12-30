import { Pool } from 'pg'

const pool = new Pool()

pool.on('error', (err) => console.error(err))

export default pool;