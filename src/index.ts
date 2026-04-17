import { Hono } from "hono";
import { logger } from "hono/logger";

const app = new Hono();
app.use("*", logger());

app.get("/", (c) => c.json({ status: "ok", message: "lary-platform is running" }));

app.get("/health", (c) => c.json({ status: "healthy", timestamp: new Date().toISOString() }));

export default app;
