import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import db from "../db.js";
import "dotenv/config";

export const register = async (req, res) => {
    const { email, password } = req.body;

    const passwordHash = await bcrypt.hash(password, 12);
    const userId = crypto.randomUUID();

    await db.execute(
        "INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)",
        [userId, email, passwordHash]
    );

    res.json({ message: "User registered" });
};

export const login = async (req, res) => {
    // Note: for GET requests, email/password will be undefined. 
    // For POST requests (from the form), they will be in req.body.
    const { email, password } = req.body || {};
    const { next } = req.query;

    if (!next) {
        return res.status(400).json({ error: "Missing redirect URL (next)" });
    }

    let user = null;

    try {
        // --- STEP 1: CHECK FOR EXISTING SESSION (Auto-Login) ---
        if (req.session?.userId) {
            const [[existingUser]] = await db.execute(
                "SELECT id, email FROM users WHERE id = ?",
                [req.session.userId]
            );
            if (existingUser) {
                user = existingUser;
            }
        }

        // --- STEP 2: IF NO SESSION, CHECK POSTED CREDENTIALS ---
        if (!user && email && password) {
            const [[foundUser]] = await db.execute(
                "SELECT * FROM users WHERE email = ?",
                [email]
            );

            if (foundUser) {
                const valid = await bcrypt.compare(password, foundUser.password_hash);
                if (valid) {
                    req.session.userId = foundUser.id;
                    user = foundUser;
                } else {
                    return res.status(401).json({ error: "Invalid credentials" });
                }
            } else {
                return res.status(401).json({ error: "Invalid credentials" });
            }
        }

        // --- STEP 3: REDIRECT TO LOGIN UI IF STILL NO USER ---
        if (!user) {
            // This handles the initial GET from b.com or a failed login attempt
            return res.redirect(`http://localhost:4000/login-page?next=${encodeURIComponent(next)}`);
        }

        // --- STEP 4: GENERATE THE HANDOVER TOKEN ---
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        // --- STEP 5: REDIRECT BACK TO CLIENT APP ---
        const redirectUrl = `${next}?token=${token}`;

        // If a.com used axios/fetch, send JSON. If browser hit it directly, redirect.
        if (req.headers['accept']?.includes('application/json') || req.headers['content-type'] === 'application/json') {
            return res.json({ redirectUrl });
        } else {
            return res.redirect(redirectUrl);
        }

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const logout = (req, res) => {
    // 1. Destroy the session in MySQL
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: "Failed to logout" });
        }
        // 2. Clear the cookie in the browser
        res.clearCookie("sso.sid");
        res.json({ message: "Logged out successfully" });
    });
};

export const status = (req, res) => {
    if (req.session && req.session.userId) {
        // Session is alive in MySQL
        return res.status(200).json({ authenticated: true });
    } else {
        // Session is dead or expired
        return res.status(401).json({ authenticated: false });
    }
};
