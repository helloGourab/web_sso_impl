// src/session/MySQLSessionStore.js
import session from "express-session";

export class MySQLSessionStore extends session.Store {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async get(sid, cb) {
        try {
            const [rows] = await this.pool.execute(
                `SELECT data FROM sessions 
         WHERE session_id = ? AND expires > ?`,
                [sid, Math.floor(Date.now() / 1000)]
            );

            if (!rows.length) return cb(null, null);

            const sess = JSON.parse(rows[0].data);
            cb(null, sess);
        } catch (err) {
            cb(err);
        }
    }

    async set(sid, sessionData, cb) {
        try {
            const expires = Math.floor(
                new Date(sessionData.cookie.expires || Date.now() + 86400000).getTime() / 1000
            );

            await this.pool.execute(
                `
        INSERT INTO sessions (session_id, expires, data)
        VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE
          expires = VALUES(expires),
          data = VALUES(data)
        `,
                [sid, expires, JSON.stringify(sessionData)]
            );

            cb(null);
        } catch (err) {
            cb(err);
        }
    }

    async destroy(sid, cb) {
        try {
            await this.pool.execute(
                "DELETE FROM sessions WHERE session_id = ?",
                [sid]
            );
            cb(null);
        } catch (err) {
            cb(err);
        }
    }
}
