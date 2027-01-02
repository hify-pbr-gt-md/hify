import { betterAuth } from "better-auth";
import db from './db.ts';
import { fromNodeHeaders } from "better-auth/node";
import type { NextFunction, Request, Response } from "express";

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

// add the user field to the request
declare global {
  namespace Express {
    interface Request {
      user?: typeof auth.$Infer.Session.user
    }
  }
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const sess = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers)
  })

  if (!sess) return res.status(401).json({ error: 'Login required' })
  
  req.user = sess.user
  next()
}