// backend/mensagem.js
// Templates de e-mail. Use {{nome}} para variáveis.
const templates = {
    welcome: {
      subject: "Bem-vindo(a), {{nome}}! 🎉",
      text: `Olá, {{nome}}!
  
  Seja muito bem-vindo(a) ao nosso projeto de demonstração.
  Este é um e-mail de boas-vindas enviado automaticamente pela nossa API em Node.js usando Resend.
  
  Abraços,
  Equipe do Projeto
  `,
      html: `
  <!doctype html>
  <html>
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Boas-vindas</title>
      <style>
        .container {
          font-family: Arial, Helvetica, sans-serif;
          max-width: 560px; margin: 0 auto; padding: 24px;
          border: 1px solid #e5e7eb; border-radius: 12px;
        }
        .title { font-size: 22px; font-weight: 700; margin: 0 0 16px; }
        .paragraph { font-size: 16px; line-height: 1.5; margin: 0 0 12px; }
        .footer { color: #6b7280; font-size: 12px; margin-top: 20px; }
        .cta {
          display: inline-block; padding: 10px 16px; text-decoration: none;
          border-radius: 10px; background: #111827; color: #fff; font-weight: 600;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <p class="title">Bem-vindo(a), {{nome}}! 🎉</p>
        <p class="paragraph">
          Este é um e-mail de boas-vindas enviado automaticamente pela nossa API em Node.js usando Resend.
        </p>
        <p class="paragraph">
          Estamos felizes por ter você aqui. Qualquer dúvida, é só responder este e-mail.
        </p>
        <a class="cta" href="https://example.com">Acessar o projeto</a>
        <p class="footer">Enviado automaticamente • Não responda se não quiser 😄</p>
      </div>
    </body>
  </html>
  `
    }
  };
  
  module.exports = templates;
  