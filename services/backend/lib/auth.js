import { betterAuth } from "better-auth";
import db from './db.js';

export const auth = betterAuth({
  basePath: '/auth',
  database: db,
  emailAndPassword: {
    enabled: true
  }
});