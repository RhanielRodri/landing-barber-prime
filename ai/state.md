---
project: Barber Prime
updated_at: "2026-12-28T17:45:00-03:00"
review_at: "2027-01-04"
status: active
current_phase: case Barber Prime enriquecido e validado localmente, pronto para commit e deploy
technical_baseline:
  commit: 2d3f4ce
  validation_status: local_qa_verified_pending_deploy
  validated_at: "2026-12-28T20:44:56Z"
  validated:
    - QA automatizado em Playwright headless no servidor estático local (desktop 1440×900 e mobile 390×844)
    - 100% das imagens locais em WebP carregadas sem 404 local e zero erros JS (`pageErrors: []`)
    - filtros de serviços (Cortes=3, Todos=8), seleção múltipla com soma automática (R$ 115), atalho de barbeiro, pré-agendamento com protocolo e prévia WhatsApp em modo simulação, persistência em `localStorage`, filtro de galeria, Lightbox com `Esc`, menu mobile e mobile 390×844 sem overflow horizontal (`scrollWidth === 390`)
    - revisão visual de todos os screenshots gerados em `docs/screenshots/`
  not_validated:
    - deploy na Vercel das alterações locais desta rodada (aguardando autorização de commit e push)
    - headers HTTP de segurança e runtime em `https://landing-barber-prime.vercel.app/` pós-deploy
source: inspeção de código, QA Playwright headless e revisão visual
source_of_truth: Git e código observável no repositório
---

# Estado do projeto

## Resumo da entrega atual (não commitada — aguardando confirmação)

- **100% PT-BR e ativos locais em WebP:** removido `i18n.js` (que também usava `innerHTML`), eliminadas todas as URLs externas do Unsplash e convertidas 8 fotos editoriais locais em `assets/*.webp` (`~456 KB` no total).
- **Conteúdo enriquecido e interativo:** tipografia `Space Grotesk` + `Plus Jakarta Sans`, Hero com prova imediata, 8 serviços com filtros e soma automática, Clube Prime (3 planos mensais), 3 barbeiros especialistas com atalho para agendar, pré-agendamento em 4 passos com datas reais dinâmicas + modo simulação de WhatsApp + `localStorage`, galeria filtrável com Lightbox, grade de depoimentos corrigida (3 colunas) e FAQ nativo (`<details>`).
- **Segurança:** zero `innerHTML` no JavaScript e `vercel.json` configurado com `HSTS`, `CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` e `Permissions-Policy`.
- **Vitrine do repositório:** `docs/screenshots/` e `README.md` atualizados.

## Próxima ação

Confirmar autorização de `git commit` e `git push origin main` para disparar o deploy na Vercel e rodar o smoke test real em `https://landing-barber-prime.vercel.app/`.
