import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("lana_news.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    email TEXT UNIQUE
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    article_id TEXT,
    user_id INTEGER,
    username TEXT,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Simple Captcha System
  const captchas = new Map<string, number>();

  app.get("/api/captcha", (req, res) => {
    const id = Math.random().toString(36).substring(7);
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    const result = num1 + num2;
    captchas.set(id, result);
    setTimeout(() => captchas.delete(id), 300000);
    res.json({ id, question: `Berapakah ${num1} + ${num2}?` });
  });

  app.post("/api/captcha/verify", (req, res) => {
    const { id, answer } = req.body;
    const expected = captchas.get(id);
    if (expected !== undefined && parseInt(answer) === expected) {
      captchas.delete(id);
      res.json({ success: true });
    } else {
      res.status(400).json({ success: false, message: "Jawaban captcha salah." });
    }
  });

  // Auth Endpoints
  app.post("/api/auth/register", (req, res) => {
    const { username, password, email } = req.body;
    try {
      const stmt = db.prepare("INSERT INTO users (username, password, email) VALUES (?, ?, ?)");
      const info = stmt.run(username, password, email);
      res.json({ success: true, userId: info.lastInsertRowid });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message.includes("UNIQUE") ? "Username atau Email sudah terdaftar." : "Gagal mendaftar." });
    }
  });

  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE username = ? AND password = ?").get(username, password) as any;
    if (user) {
      res.json({ success: true, user: { id: user.id, username: user.username, email: user.email } });
    } else {
      res.status(401).json({ success: false, message: "Username atau Password salah." });
    }
  });

  // Comments Endpoints
  app.get("/api/comments/:articleId", (req, res) => {
    const comments = db.prepare("SELECT * FROM comments WHERE article_id = ? ORDER BY created_at DESC").all(req.params.articleId);
    res.json(comments);
  });

  app.post("/api/comments", (req, res) => {
    const { articleId, userId, username, content } = req.body;
    try {
      const stmt = db.prepare("INSERT INTO comments (article_id, user_id, username, content) VALUES (?, ?, ?, ?)");
      stmt.run(articleId, userId, username, content);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ success: false, message: "Gagal mengirim komentar." });
    }
  });

  // Newsletter Endpoint
  app.post("/api/newsletter", (req, res) => {
    const { email } = req.body;
    // In real app, save to DB
    res.json({ success: true, message: `Terima kasih! ${email} telah terdaftar di newsletter kami.` });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
