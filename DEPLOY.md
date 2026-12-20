# Como completar o deploy

O repositório foi iniciado com as adaptações para Render.

1. Clone: `git clone https://github.com/estudamatheus12ribeiro-commits/banca-atlas.git`
2. Copie da pasta local `BANCA_Homologacao_vNext` para o clone:
   - Toda a pasta `dist/`
   - `server/stage.mjs`
   - `server/pdf-tools.mjs`
   - `server/http.mjs` (já adaptado, ou use o da pasta)
3. `git add . && git commit -m "Adicionar dist e server completo" && git push`
4. No Render: New > Web Service > conecte o repo `banca-atlas`
5. Runtime: Node
6. Build Command: (vazio)
7. Start Command: `npm start`
8. Environment Variables:
   - BANCA_TEST_PASSWORD = (senha com 14+ caracteres)
9. Create Web Service
10. Aguarde o deploy e copie a URL (ex: https://banca-atlas.onrender.com)

O banco SQLite reseta no plano free a cada restart. Exporte o backup JSON regularmente.
