# Projeto: E-mail de Boas-vindas (HTML + CSS + JS + Node + Resend)

## Requisitos
- Node.js 18+
- Chave da Resend (https://resend.com)

## Como rodar
1) Instale as dependências do backend:
```bash
cd backend
npm install
cp .env.example .env
# edite o arquivo .env e preencha RESEND_API_KEY e RESEND_FROM
```

2) Inicie o servidor:
```bash
npm run start
# ou durante o desenvolvimento:
npm run dev
```

3) Abra o frontend:
- Basta abrir `frontend/index.html` no navegador (duplo clique ou via servidor estático).
- Se o backend estiver em outra máquina/porta, ajuste `API_BASE` em `frontend/script.js`.

## Rotas
- `GET /api/status` → status da API.
- `POST /send-welcome` → body JSON `{ "nome": "Fulana", "email": "fulana@exemplo.com" }`.

## Templates
Os templates estão em `backend/mensagem.js`. Use `{{nome}}` onde quiser que o nome real apareça.
A substituição é feita no backend de forma segura (escapa HTML para o template `html`).

## Observações de segurança
- O backend valida e normaliza o `nome` e `email`.
- O nome é escapado no HTML para evitar injeção.
- Configure domínios de envio corretos na Resend (`RESEND_FROM`).

## Layout
O layout do frontend é autoral (não usa o design do professor), responsivo e com feedback visual.
