// backend/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Resend } = require("resend");
const templates = require("./mensagem");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Util: validações e helpers
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

function escapeHtml(unsafe) {
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function substitute(template, vars = {}) {
  let out = template;
  for (const [key, val] of Object.entries(vars)) {
    const safe = key === "nome_html" ? escapeHtml(val) : val;
    const re = new RegExp(`{{\\s*${key}\\s*}}`, "g");
    out = out.replace(re, safe);
  }
  return out;
}

app.get("/api/status", (req, res) => {
  res.json({
    ok: true,
    service: "welcome-mailer",
    time: new Date().toISOString(),
    uptime_s: process.uptime(),
  });
});

app.post("/send-welcome", async (req, res) => {
  try {
    const { nome, email } = req.body || {};

    // Validações
    if (!nome || typeof nome !== "string" || nome.trim().length < 2) {
      return res.status(400).json({ ok: false, error: "Nome inválido. Use pelo menos 2 caracteres." });
    }
    if (!email || typeof email !== "string" || !emailRegex.test(email)) {
      return res.status(400).json({ ok: false, error: "E-mail inválido." });
    }

    // Carrega template e faz substituição
    const t = templates.welcome;
    if (!t) {
      return res.status(500).json({ ok: false, error: "Template de e-mail não encontrado." });
    }

    const vars = {
      nome: nome.trim(),
      nome_html: nome.trim() // versão escapada para HTML
    };

    const subject = substitute(t.subject, vars);
    const text = substitute(t.text, vars);
    const html = substitute(t.html, vars);

    // Configura Resend
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM; // ex: "Projeto <no-reply@seu-dominio.com>"
    if (!apiKey || !from) {
      return res.status(500).json({ ok: false, error: "Configuração da Resend ausente (.env)." });
    }

    const resend = new Resend(apiKey);

    // Envio
    const result = await resend.emails.send({
      from,
      to: email,
      subject,
      text,
      html,
    });

    // A API da Resend costuma retornar um id na resposta
    res.json({ ok: true, messageId: result?.data?.id || null });
  } catch (err) {
    console.error("Erro no /send-welcome:", err);
    const msg = err?.message || "Erro interno ao enviar e-mail.";
    res.status(500).json({ ok: false, error: msg });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
