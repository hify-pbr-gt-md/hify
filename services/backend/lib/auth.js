import { betterAuth } from "better-auth";
import db from './db.js';
import { fromNodeHeaders } from "better-auth/node";

export const auth = betterAuth({
  database: db,
  emailAndPassword: {
    enabled: true
  },
  user: {
    additionalFields: {
      role: { type: 'string', defaultValue: 'listener', input: false }
    }
  }
});

export async function requireAuth(req, res, next) {
  const sess = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers)
  })

  if (!sess) return res.status(401).json({ error: 'Login required' })
  
  req.user = sess.user
  next()
}