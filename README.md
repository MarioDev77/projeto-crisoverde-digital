# Crisoverde Digital — site institucional (React + Vite)

Site em React 19 + Vite. Visual, conteúdo e comportamento são os do site anterior (HTML/CSS/JS puro).

## Comandos

```bash
npm install        # instala as dependências
npm run dev        # ambiente local (http://localhost:5173)
npm run build      # gera a versão de produção em dist/
npm run preview    # serve o dist/ localmente (aplica a Content-Security-Policy)
```

## Estrutura

```
index.html                 # entrada do Vite: metadados (SEO, Open Graph, favicon), fontes, guard da vinheta
vite.config.js             # React + injeção da CSP no build
public/                    # arquivos servidos por URL fixa (copiados como estão para dist/)
├── favicon/
├── googlea1c532a907be6a60.html · sitemap.xml
└── assets/
    ├── js/intro-guard.js  # roda no <head>, antes da primeira pintura
    ├── img/intro-logo.png # logo da vinheta (também pré-carregada no index.html)
    └── videos/*.mp4
src/
├── main.jsx · App.jsx · links.js
├── components/            # Intro, Navbar, Footer, FloatingWidget, VideoModal, Reveal, BrandFloaters
├── sections/              # Hero, Proposito, VideoGallery, Jogos, Ods, Depoimentos, CtaCrisomoeda, Chatbot
├── styles/                # style.css, intro.css (CSS original, sem alterações de seletores)
└── assets/                # imagens importadas pelo código (index.js reúne os imports)
```

## Abertura (vinheta + hero)

### Vinheta
Animação curta (~2 s) exibida **uma vez por sessão** (sessionStorage): fundo verde-escuro, logo original em destaque
e um fio de progresso. Sem partículas, sem linha animada, sem textos decorativos.

- **Pular:** botão "Pular" (canto inferior direito), tecla Esc, toque/clique em qualquer lugar ou rolagem.
- **Movimento reduzido:** quem tem `prefers-reduced-motion` não vê a vinheta.
- **Não bloqueia o conteúdo:** não trava a rolagem; se o JS falhar, a vinheta some sozinha em 2,2 s (regra `:not([data-cv-ready])` no CSS).

Arquivos: `src/styles/intro.css` · `src/components/Intro.jsx` (objeto `CONFIG`: `holdMs`, `exitMs`, `once`) ·
`public/assets/js/intro-guard.js` (roda no `<head>`) · `public/assets/img/intro-logo.png`.
Para rever durante o desenvolvimento: acrescente `?intro=1` à URL.

### Hero (primeira tela)
Mensagem principal, explicação curta, dois botões ("Conheça o projeto" / "Explorar os jogos") e a imagem do universo Crisoverde
(`src/assets/img/hero/hero-limpo.jpg`, com versão `hero-limpo-960.jpg` para celular). O dado de 13,8% fica em `.hero-fact`, com contexto e linha de fonte
(`.hero-fact-src`): para completar, inclua ano, amostra e método da pesquisa.
Componente: `src/sections/Hero.jsx`. Estilos: bloco "HERO" em `src/styles/style.css`.

### Vídeo de fundo do hero
Vídeo de Crisópolis (letreiro, escola, igreja, Crisoman e Crisogirl) como plano de fundo, sem som, em loop, com overlay verde
(forte à esquerda, transparente à direita). Componente: `src/components/HeroVideo.jsx` · estilos: bloco "HERO — vídeo de fundo" em `src/styles/style.css`.

- Arquivos: `public/assets/videos/hero-crisopolis.mp4` (desktop, ~2,6 MB) · `hero-crisopolis-mobile.mp4` (recorte vertical, ≤ 600px, ~0,9 MB) ·
  `public/assets/img/hero-crisopolis-poster.jpg` (poster / imagem estática).
- Sem vídeo (só o poster): `prefers-reduced-motion`, modo de economia de dados, conexão 2G ou pouca memória.
- Pausa quando o hero sai da tela. Há um único `<video>` na página.
- A imagem enquadrada (`.hero-visual`) está oculta por CSS, pois o vídeo já mostra os personagens; para voltar, apague a regra `.hero-visual { display: none; }`.
- As imagens `hero-limpo*.jpg`, `hero-poluido.jpg` e `hero-video-poster.jpg` seguem em `src/assets/img/hero/`.

## Cookies e privacidade (LGPD)

Banner de consentimento + página `/cookies` (Política de Cookies).

- **Escolha salva** no cookie próprio `cv_cookie_consent` (180 dias; guarda `analytics`, versão da política e data).
- **Nada opcional vem marcado.** Estatísticas (Vercel Web Analytics) só carregam depois do "Aceitar"; ao rejeitar/retirar,
  o script é removido. Em `npm run dev` o script nunca é carregado (só em produção).
- **Reabrir preferências:** link "Preferências de cookies" no rodapé ou botão na página `/cookies`.
- **Nova versão da política:** altere `POLICY_VERSION` em `src/lib/consent.js` — todos serão consultados de novo.
- Arquivos: `src/lib/consent.js` (lógica) · `src/components/CookieConsent.jsx` (banner + janela) ·
  `src/pages/CookiePolicy.jsx` · `src/styles/cookies.css` · `vercel.json` (reescreve `/cookies` para o `index.html`).
- Para as estatísticas funcionarem, ative **Web Analytics** no painel do projeto na Vercel e faça um novo deploy.

## Publicação (Vercel)
Preset Vite: comando `npm run build`, pasta de saída `dist`. Se o repositório tiver um `vercel.json` próprio
(headers de segurança, por exemplo), mantenha-o.
