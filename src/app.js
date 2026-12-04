import cors from 'cors';
import express from 'express';
import authRoutes from './routes/authRoutes.js';
import vaultRoutes from "./routes/vaultRoutes.js";

export function createApp() {
    const app = express();

    app.use(
        cors({origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true})
    );
    app.use(express.json({ limit: '1mb' }));
    app.get("/health", (req, res) => {
        res.status(200).json({ status: "ok" });
    });
    app.use("/api/auth", authRoutes);
    app.use("/api/vault", vaultRoutes);
    return app;
}