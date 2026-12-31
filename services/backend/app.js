import express from 'express';
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth";
import users from './routes/users.js'
import healtcheck from './routes/healthcheck.js'

const app = express();
const port = 3000;

app.all('/api/auth/{*any}', toNodeHandler(auth));

app.use(express.json())

app.use('/users', users)
app.use('/healthcheck', healtcheck)

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});