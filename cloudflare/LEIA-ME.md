# Serviço para apagar fotos da nuvem (Cloudflare)

O Cloudinary só apaga fotos com a chave secreta da conta. Essa chave não pode ficar no app,
então ela fica neste pequeno serviço grátis na Cloudflare. O serviço só aceita quem está logado
no Parfum com a conta Google escolhida.

## Como configurar (uma vez)

1. Entre em dash.cloudflare.com (conta grátis).
2. Workers & Pages > Create > Start with Hello World. Dê o nome `parfum-fotos` e toque em Deploy.
3. Toque em Edit code, apague o código de exemplo, cole todo o arquivo `parfum-fotos-worker.js` e toque em Deploy.
4. No Worker, abra Settings > Variables and Secrets e adicione:
   - `CLOUD_NAME` (Text): nome da conta Cloudinary
   - `ALLOWED_EMAIL` (Text): o e-mail da conta Google que você usa no Parfum
   - `CLOUDINARY_API_KEY` (Secret) e `CLOUDINARY_API_SECRET` (Secret): no Cloudinary, em Settings > API Keys
5. Copie o endereço do Worker (algo como `https://parfum-fotos.SEU-NOME.workers.dev`).
6. No Parfum: Configurações > Fotos na Nuvem > campo "Serviço para apagar", cole o endereço e toque em Salvar.

Pronto: ao editar um perfume, em "Recuperar da nuvem", aparecem todas as fotos da conta e o botão 🗑 Apagar.
Fotos que estão em algum perfume ficam com cadeado e não podem ser apagadas.
