# BANCA Atlas - Residência Médica

Sistema de estudo para residência médica, adaptado para hospedagem pública.

## Deploy no Render

1. Conecte este repositório no Render (https://render.com).
2. Crie um Web Service, selecione o repo `banca-atlas`.
3. Build Command: (deixe vazio ou `npm install` — não há dependências)
4. Start Command: `npm start`
5. Environment: Node
6. Em Environment Variables, adicione:
   - `BANCA_TEST_PASSWORD` = uma senha com 14+ caracteres (ex: MinhaSenhaSegura123!)
   - `NODE_VERSION` = 22 (ou deixe Render detectar)
7. Deploy. Você receberá um subdomínio tipo `banca-atlas.onrender.com`.

**Atenção:** O banco SQLite é efêmero no plano free do Render (reseta a cada restart/deploy). Use o backup JSON da aplicação para exportar dados.

Acesso: abra a URL e entre com a senha definida em `BANCA_TEST_PASSWORD`.
