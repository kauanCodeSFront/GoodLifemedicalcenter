// server.js
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// Webhook direto no código (não usa variável de ambiente)
const WEBHOOK_URL = "https://discordapp.com/api/webhooks/1451365634838630431/XgSjwZa8UpqcaNQnfAJnhw6Q3CvY6y0DYYaF1Wb-H7ilMin1ak2c9fRQRf1zm_5D_9sM";

// Health check para Render
app.get("/healthz", (req, res) => res.send("OK"));

// Endpoint do formulário
app.post("/edital", async (req, res) => {
  const d = req.body;

  const embed = {
    title: "📋 Novo formulário - Edital HP",
    color: 5793266,
    fields: [
      { name: "Nome", value: d.nome || "Não informado" },
      { name: "Passaporte", value: d.passaporte || "Não informado" },
      { name: "Idade IRL", value: d.idade || "Não informado", inline: true },
      { name: "Discord", value: d.discord || "Não informado", inline: true },
      { name: "Tempo na cidade", value: d.tempoCidade || "Não informado" },
      { name: "Conhecimentos", value: d.conhecimentos || "Não informado" },
      { name: "Atendimento", value: d.atendimento || "Não informado" },
      { name: "Experiência", value: d.experiencia || "Não informado" },
      { name: "Microfone", value: d.microfone || "Não informado" },
      { name: "Disponibilidade", value: d.tempoDisponivel || "Não informado" },
      { name: "CNH", value: d.cnh || "Não informado" },
      { name: "Períodos", value: d.periodos || "Não informado" },
    ],
    timestamp: new Date(),
    footer: { text: "Sistema de recrutamento" },
  };

  try {
    await axios.post(WEBHOOK_URL, { embeds: [embed] });
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Erro ao enviar para o Discord:", err);
    res.status(500).json({ error: "Erro ao enviar para o Discord" });
  }
});

// Usa porta do Render ou 3001 local
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`);
});
