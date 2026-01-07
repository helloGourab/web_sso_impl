// src/middleware/validateNext.js
// whitelisted frontend client domains that can be in next param in url during auth
const ALLOWED_DOMAINS = ["http://localhost:5173", "http://localhost:5172"];

export const validateNext = (req, res, next) => {
    const nextUrl = req.query.next;

    if (!nextUrl) {
        return res.status(400).send("Missing 'next' redirect URL.");
    }

    try {
        const parsed = new URL(nextUrl);
        if (!ALLOWED_DOMAINS.includes(parsed.origin)) {
            return res.status(403).send("Unauthorized redirect domain.");
        }
        // If everything is fine, move to the actual controller
        next();
    } catch (err) {
        return res.status(400).send("Invalid 'next' URL format.");
    }
};