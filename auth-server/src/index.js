// src/index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import { sessionMiddleware } from "./config/session.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5172"],
    credentials: true,
}));

app.use(express.json());
app.use(sessionMiddleware);
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRoutes);
app.get("/login-page", (req, res) => {
    const next = req.query.next;
    res.send(`
        <html>
            <head><title>SSO Login</title></head>
            <body>
                <h2>Login to SSO</h2>
                <form action="/auth/login?next=${encodeURIComponent(next)}" method="POST">
                    <div>
                        <label>Email:</label>
                        <input type="email" name="email" required />
                    </div>
                    <div>
                        <label>Password:</label>
                        <input type="password" name="password" required />
                    </div>
                    <button type="submit">Login</button>
                </form>
            </body>
        </html>
    `);
});

app.listen(process.env.PORT, () => {
    console.log(`Auth server running on port ${process.env.PORT}`);
});
