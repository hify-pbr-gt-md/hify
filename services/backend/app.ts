import express from 'express';
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.ts";
import users from './routes/users.ts'
import healtcheck from './routes/healthcheck.ts'
import path from 'path'
import tracks from './routes/tracks.ts'

const app = express();
const port = 3000;

app.all('/api/auth/{*any}', toNodeHandler(auth));

app.use(express.json())

app.use('/api/users', users)
app.use('/api/healthcheck', healtcheck)
app.use('/api/hls', express.static(path.join(import.meta.dirname, 'media/hls')))
app.use('/api/tracks', tracks)

app.get('/api', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});