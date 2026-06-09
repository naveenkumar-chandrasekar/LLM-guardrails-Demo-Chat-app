import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import { createGuardrailsRouter, guardrailsMiddleware } from "llm-guardrails";
import chatRouter from "./routes/chat.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
const isProd = process.env.NODE_ENV === "production";

app.use(express.json({ limit: "1mb" }));

// Policy dashboard + logs UI at /guardrails/
app.use("/guardrails", createGuardrailsRouter());

// Chat API — guardrails middleware runs before the route handler
app.use(
  "/api/chat",
  guardrailsMiddleware({ policyFile: "default.yaml" }),
  chatRouter
);

if (isProd) {
  app.use(express.static(path.join(__dirname, "frontend/dist")));
  app.get("*", (_req, res) =>
    res.sendFile(path.join(__dirname, "frontend/dist/index.html"))
  );
}

app.listen(PORT, () => {
  console.log(`Backend  → http://localhost:${PORT}`);
  console.log(`Policies → http://localhost:${PORT}/guardrails/`);
  if (!isProd) console.log(`Frontend → http://localhost:5173`);
});
