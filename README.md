## Abertura (vinheta + hero)

### Vinheta
Animação curta (~2 s) exibida **uma vez por sessão** (sessionStorage): fundo verde-escuro, logo original em destaque
e um fio de progresso. Sem partículas, sem linha animada, sem textos decorativos.

- **Pular:** botão "Pular" (canto inferior direito), tecla Esc, toque/clique em qualquer lugar ou rolagem.
- **Movimento reduzido:** quem tem `prefers-reduced-motion` não vê a vinheta.
- **Não bloqueia o conteúdo:** não trava a rolagem; se o JS falhar, a vinheta some sozinha em 2,2 s (regra `:not([data-cv-ready])` no CSS).

Arquivos: `style/intro.css` · `js/intro.js` (objeto `CONFIG`: `holdMs`, `exitMs`, `once`) · `js/intro-guard.js` (roda no `<head>`) · `img/intro-logo.png` · bloco `#cv-intro` no `index.html`.
Para rever durante o desenvolvimento: acrescente `?intro=1` à URL.

### Hero (primeira tela)
Mensagem principal, explicação curta, dois botões ("Conheça o projeto" / "Explorar os jogos") e a imagem do universo Crisoverde
(`img/hero/hero-limpo.jpg`, com versão `hero-limpo-960.jpg` para celular). O dado de 13,8% fica em `.hero-fact`, com contexto e linha de fonte
(`.hero-fact-src`): para completar, inclua ano, amostra e método da pesquisa.
Estilos: bloco "HERO" em `style/style.css`.

O hero não usa mais vídeo, névoa nem partículas. Foram removidos `js/hero-atmosphere.js`, `js/hero-video.js`, `js/hero.js`,
`js/canvasui/` e `videos/hero-cidade-poluida-loop.mp4`. As imagens `img/hero/hero-poluido.jpg` e `img/hero/hero-video-poster.jpg`
seguem no projeto, sem uso no momento.
