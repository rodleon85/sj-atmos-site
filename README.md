# SJ Atmos – site institucional

Site estático (HTML + CSS + JS puro, sem build) da divisão de climatização da São José Engenharia e Manutenção de Equipamentos LTDA.

## Abrir localmente
Abra `index.html` no navegador, ou rode um servidor simples: `python -m http.server 8080` e acesse http://localhost:8080.

## Publicar
- **Cloudflare Pages:** conecte o repositório, framework "None", build command vazio, output directory `/` (raiz).
- **GitHub Pages:** Settings > Pages > branch `main`, pasta `/ (root)`.

## Área do cliente
O botão aponta para `https://arcond-app-13968c2f3430.herokuapp.com/login`. Trocar por um domínio próprio quando existir (ex.: `app.sjatmos.com.br`). O link aparece no menu, no hero, na seção "Área do cliente" e no rodapé em `index.html`.

## Origem da arte
- `hero-art.svg` e `about-art.svg`: geradas pelo Codex CLI (originais, sem fotos de banco de imagens).
- Logotipo (`logo*.svg`, `favicon.svg`): aproximação provisória em SVG do conceito de identidade.

## TODOs a confirmar
- [ ] E-mail de contato real (`CONTACT_EMAIL` em `assets/js/main.js`; hoje `contato@sjatmos.com.br`)
- [ ] Número de WhatsApp (`WHATSAPP_NUMBER` em `assets/js/main.js`; vazio = botão oculto)
- [ ] Endereço (não publicado)
- [ ] Serviços, região e público reais (hoje são hipóteses)
- [ ] Textos de "Quem somos" (tempo de atuação, certificações), sem inventar números
- [ ] Logos de clientes, apenas com autorização (há um bloco comentado em `index.html`)
- [ ] Logotipo vetorial final por designer (os SVGs atuais são provisórios)
- [ ] Imagem Open Graph (1200x630) e `og:url`
- [ ] Arte raster/fotos (nenhuma usada; tudo é SVG/CSS)
- [ ] Hospedar a fonte Manrope localmente, se quiser evitar o Google Fonts
