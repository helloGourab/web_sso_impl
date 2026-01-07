// src/config/session.js
import session from "express-session";
import pool from "../db.js";
import { MySQLSessionStore } from "../session/MySQLSessionStore.js";
import "dotenv/config";

export const sessionMiddleware = session({
    name: "sso.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: new MySQLSessionStore(pool),
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 1000 * 60 * 60 * 24,
    },
});
