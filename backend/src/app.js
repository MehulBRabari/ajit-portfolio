import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import { isDbReady } from "./config/db.js";
import contactRouter from "./routes/contact.route.js";

const app = express();

app.set("trust proxy", 1); // Render/Vercel sit behind a proxy — needed for correct IPs in rate limiting
app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigins.includes("*") ? "*" : env.corsOrigins,
    methods: ["GET", "POST"],
  }),
);
app.use(express.json({ limit: "20kb" }));

// Health check — the portfolio pings this to wake the server, and uptime
// monitors can call it to keep the free Render instance awake.
app.get(["/", "/test", "/api/health"], (req, res) => {
  res.json({ ok: true, service: "portfolio-backend", db: isDbReady() ? "connected" : "disconnected", time: new Date().toISOString() });
});

app.use("/api", contactRouter);

app.use((req, res) => res.status(404).json({ success: false, message: "Not found" }));

// Central error handler (bad JSON, etc.)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    success: false,
    message: status === 400 ? "Invalid request body." : "Something went wrong. Please try again.",
  });
});

export default app;
