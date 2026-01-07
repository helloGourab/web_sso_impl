// src/middleware/requireAuth.js
import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
    // 1️⃣ Session-based auth (primary for SSO)
    if (!req.session?.userId) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    next();
};
