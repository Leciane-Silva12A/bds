// frontend/script.js
const API_BASE = (location.hostname === "localhost" || location.hostname === "127.0.0.1")
  ? "http://localhost:3000"
  : ""; // se hospedado junto ao backend, deixe vazio para usar mesma origem

const form = document.getElementById("welcomeForm");
const feedback = document.getElementById("feedback");
const sendBtn = document.getElementById("sendBtn");
const statusChip = document.getElementById("statusChip");

async function checkStatus() {
  try {
    const res = await fetch(`${API_BASE}/api/status`);
    const data = await res.json();
    if (data.ok) {
      statusChip.textContent = "API online";
      statusChip.style.color = "#10b981";
    } else {
      statusChip.textContent = "API offline";
      statusChip.style.color = "#ef4444";
    }
  } catch {
    statusChip.textContent = "API offline";
    statusChip.style.color = "#ef4444";
  }
}
checkStatus();

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  feedback.className = "feedback";
  feedback.textContent = "";

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  const errors = { nome: "", email: "" };
  if (nome.length < 2) errors.nome = "Use pelo menos 2 caracteres.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) errors.email = "E-mail inválido.";

  document.querySelector('[data-for="nome"]').textContent = errors.nome;
  document.querySelector('[data-for="email"]').textContent = errors.email;

  if (errors.nome || errors.email) return;

  sendBtn.disabled = true;
  sendBtn.textContent = "Enviando…";

  try {
    const res = await fetch(`${API_BASE}/send-welcome`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      feedback.classList.add("success");
      feedback.textContent = "E-mail enviado! Verifique sua caixa de entrada.";
      form.reset();
    } else {
      feedback.classList.add("error");
      feedback.textContent = data.error || "Falha ao enviar e-mail.";
    }
  } catch (err) {
    feedback.classList.add("error");
    feedback.textContent = "Erro de conexão com a API.";
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Enviar boas-vindas";
  }
});
