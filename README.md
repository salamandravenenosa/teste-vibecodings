# Vibecodes — Purple Edition

## Project Overview
- **Name**: Vibecodes (réplica visual com paleta roxa)
- **Goal**: Replicar com fidelidade técnica e estética o front-end de `vibecodings.com.br`, adaptando a paleta primária de azul para tons de **roxo vibrante** (`#a855f7` / `#8b5cf6`).
- **Features**:
  - Header fixo com blur, navegação e theme switcher (light/dark/system)
  - Hero com gradiente spotlight, grid de fundo, pontos flutuantes animados e CTA duplo
  - Seção "Esse é você" (pain points em cards)
  - Bento grid de issues/snippets (VibeCodes)
  - 5 seções de features alternadas (VibeSecurity, VibeBluePrint, VibeCopy, VibeSpeed, VibeDesign)
  - Logos infinite scroll (social proof)
  - 3 planos de pricing (mensal/trimestral/anual) com card destacado
  - Grid de 6 depoimentos
  - FAQ com `<details>` acordeão animado
  - CTA final + Footer completo

## URLs
- **Local Dev**: http://localhost:3000
- **GitHub**: https://github.com/salamandravenenosa/teste-vibecodings

## Tech Stack
- **Hono** + **Cloudflare Pages** (edge runtime)
- **Vite** (build)
- **GSAP + ScrollTrigger** (animações)
- **CSS puro** com variáveis (design system roxo)
- **FontAwesome 6** (ícones)
- **Google Fonts** (Inter + JetBrains Mono)

## Design System
- **Cor primária**: `#a855f7` (purple-500) → `#8b5cf6` (vibrant) → `#7e22ce` (deep)
- **Background**: `#000000` / `#0a0a0a` / `#0c0c0e`
- **Texto**: `#ffffff` / `#a1a1aa` / `#71717a`
- **Tipografia**: Inter (UI), JetBrains Mono (code/meta)
- **Espaçamento**: sistema 8px base, seções 120px

## Animações implementadas
- ✅ Reveal on scroll (fade+up com stagger)
- ✅ Parallax do spotlight e grid no hero
- ✅ Pontos flutuantes animados (24 dots no hero)
- ✅ Counter animado do PageSpeed score
- ✅ Magic border (conic-gradient rotativo nos issue cards)
- ✅ Card glow seguindo mouse (radial gradient)
- ✅ Logos infinite scroll (CSS animation)
- ✅ Blueprint cells com pulse aleatório
- ✅ Security shield com float + ripple
- ✅ FAQ accordion com fade animation
- ✅ Smooth scroll para âncoras
- ✅ Header dinâmico no scroll

## User Guide
1. `npm install` (já instalado)
2. `npm run build` — gera `dist/` para Cloudflare Pages
3. `pm2 start ecosystem.config.cjs` — inicia em http://localhost:3000
4. `pm2 logs --nostream` — checa logs

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ Local active / ⏳ Cloudflare deploy pendente
- **Last Updated**: 2026-05-11

## Estrutura
```
src/
  index.tsx       # Todas as seções JSX (Hono)
  renderer.tsx    # Document shell (head/meta/scripts)
public/static/
  style.css       # Design system + componentes + animações
  app.js          # GSAP + ScrollTrigger + interações
```
