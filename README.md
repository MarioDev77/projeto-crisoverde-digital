# Crisoverde: O Despertar da Natureza

RPG 2D top-down de aventura, exploração e sustentabilidade. **Estado atual: Etapa 1 (fundação técnica).**

```
frontend/   React + TypeScript + Vite · motor de canvas em src/game · interface em src/ui
backend/    Node.js + TypeScript + Express + Prisma + PostgreSQL (esqueleto: /health)
shared/     Tipos compartilhados (contrato da API e esquema versionado do save)
docs/       Arquitetura, assets, changelog
```

## Como rodar

Requisitos: Node.js 20+.

```bash
# 1) Frontend
cd frontend
npm install
npm run dev            # http://localhost:5173

# 2) Backend (opcional na Etapa 1; o jogo funciona sem ele)
cd backend
npm install
cp .env.example .env   # DATABASE_URL é opcional por enquanto
npx prisma generate    # necessário uma vez (baixa os binários do Prisma)
npm run dev            # http://localhost:3333/health
```

## O que testar na Etapa 1

1. Abrir `http://localhost:5173`: aparece a cena de teste com a imagem de referência do Capítulo 1.
2. **WASD/setas** movem o quadrado rosa **PLACEHOLDER**; **E/Enter/Espaço** incrementa o contador de interações.
3. **F3** mostra/oculta o diagnóstico: status, cena, FPS, assets carregados e estado do backend.
4. Com o backend desligado, o diagnóstico mostra "offline" e o jogo continua funcionando.
5. Para ver o tratamento de erro: renomear `frontend/public/assets/maps/ch01_referencia.png` e recarregar. Deve aparecer "Não foi possível iniciar o jogo" com o asset citado.
6. `npm run build` (frontend) e `npm run typecheck` (frontend e backend) sem erros.

## Scripts

| Pasta | Script | Função |
|---|---|---|
| frontend | `dev` · `build` · `preview` · `typecheck` | desenvolvimento, build de produção, checagem de tipos |
| backend | `dev` · `build` · `start` · `typecheck` · `db:push` | servidor, compilação (gera o Prisma Client), execução, schema no banco |

Detalhes de arquitetura em `docs/ARQUITETURA.md`.


## Controles do jogo
WASD/setas mover · **Shift** correr · **E/Enter/Espaço** interagir e avançar diálogos · **Q** EcoScan · **Tab** trocar Ricardo/Vanessa · **J/I/Esc** painel · **M** som · **F3** diagnóstico · **F4** mostrar colisões.

## Regerar a colisão e os sprites
```
python3 tools/build_collision.py --preview   # gera máscaras manuais alinhadas às estradas atuais dos dois capítulos
python3 tools/export_sprites.py              # fatia assets_source/prancha_personagens_v2.png em sprites v_*.png
```
(requerem Python 3 com numpy, opencv-python, pillow e scipy). Para ajustar um obstáculo ou trilha, edite os dicionários `ADD`, `CORRIDORS` e `BLOCK` no início de `tools/build_collision.py`.

## Áudio (música calma, ambientação e efeitos)
- O jogo **gera** o som sozinho: música calma em Dó maior que fica mais brilhante conforme a natureza se recupera, vento, água (só perto do lago/rio/cachoeira), pássaros e sapos, passos (terra ou madeira no píer e nas pontes) e efeitos. A música abaixa durante os diálogos. **M** liga/desliga tudo, **N** só a música (a escolha fica salva).
- Para usar sons reais do **Freesound**: crie uma chave grátis em https://freesound.org/apiv2/apply e rode
```
export FREESOUND_TOKEN=sua_chave
python3 tools/freesound_fetch.py search music      # lista candidatos (com link para ouvir)
python3 tools/freesound_fetch.py id music 123456   # fixa o som que você escolheu
python3 tools/freesound_fetch.py get               # baixa tudo (só CC0; --allow-by aceita CC-BY)
```
  Os arquivos vão para `frontend/public/assets/audio/` com `manifest.json` e `CREDITS-AUDIO.md` (autores/licenças: mantenha junto do jogo). O jogo usa os arquivos automaticamente e gera só o que faltar. As buscas ficam em `tools/audio_sources.json` (papéis: music, amb_forest, amb_wind, amb_water, bird, frog, step_dirt, step_wood, sfx_pick, sfx_good, sfx_bad, sfx_scan, sfx_plant, sfx_switch).

## Etapa 2
NPCs caminham pelo mapa; dicas curtas ensinam os controles na primeira missão; com o EcoScan, **E** perto de um animal registra a espécie no Diário (capivara, sapo, tartaruga, borboleta). Teste: `npm run dev` em `frontend/` e `python3 tools/test_etapa2.py` (requer Playwright para Python).
