# Barber Prime

Landing page interativa para barbearia local — case demonstrativo da **SOR ONE** focado em presença digital de alto padrão e conversão com pré-agendamento rápido.

## Demo

| | URL |
|---|---|
| **Site** | https://landing-barber-prime.vercel.app/ |

> **Modo simulação:** para evitar links para números fictícios, o pré-agendamento gera um protocolo demonstrativo (`#BP-XXXX`) e a prévia completa da mensagem formatada para WhatsApp com cópia em 1 clique. Em implantação real para uma barbearia, basta definir `demoMode: false` e o número comercial em `script.js`.

## Funcionalidades

- **Hero editorial com prova imediata:** foto local em WebP (`assets/hero-barber.webp`), chamada clara e barra de diferenciais (`4,9 ★`, hora marcada, cortesias e formas de pagamento)
- **Cardápio completo (8 serviços):** filtros rápidos por categoria (`Todos`, `Cortes`, `Barba`, `Combos`, `Tratamentos`), seleção múltipla sincronizada com o agendamento e barra de resumo com soma automática de valor e duração
- **Clube Barber Prime (Planos Mensais):** 3 planos recorrentes de corte/barba com botão direto que pré-seleciona o interesse no pré-agendamento
- **Equipe de barbeiros:** 3 especialistas com especialidades e botão rápido `"Agendar com [Nome]"`
- **Pré-agendamento interativo (4 passos):** serviços sincronizados, profissional, próximos 6 dias úteis gerados dinamicamente + horários, resumo ao vivo com valor e tempo total, persistência em `localStorage` e prévia WhatsApp em modo simulação
- **Galeria local em WebP com Lightbox:** 6 fotos próprias filtráveis (`Cortes`, `Barba`, `Ambiente`) com visualização ampliada e navegação por teclado (`Esc`, `←`, `→`)
- **Sobre, Depoimentos (3 colunas), FAQ nativo e Localização:** perguntas frequentes acessíveis (`<details>`), endereço e mapa embutido
- **Zero dependências externas de imagem e segurança:** todas as 8 fotos otimizadas em WebP local (`~456 KB` total), zero `innerHTML` no JavaScript e `vercel.json` com headers HTTP de segurança (`HSTS`, `CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`)

## Tecnologias

- HTML5 semântico, CSS3 puro e JavaScript vanilla (zero framework, zero build)
- Google Maps Embed
- Deploy: Vercel

## Screenshots

### Hero — desktop
![Hero desktop](docs/screenshots/hero-desktop.png)

### Cardápio de serviços com seleção ao vivo
![Serviços](docs/screenshots/servicos-desktop.png)

### Clube mensal
![Clube mensal](docs/screenshots/clube-desktop.png)

### Pré-agendamento interativo (modo simulação)
![Pré-agendamento](docs/screenshots/agendamento-desktop.png)

### Contato, mapa e rodapé
![Contato e rodapé](docs/screenshots/footer-desktop.png)

### Hero — mobile
![Hero mobile](docs/screenshots/hero-mobile.png)

## Como rodar localmente

```bash
git clone https://github.com/RhanielRodri/landing-barber-prime.git
cd landing-barber-prime
```

Abra `index.html` diretamente no navegador (ou sirva localmente com qualquer servidor estático).

## Autor

Desenvolvido por Rhaniel Rodrigues — **SOR ONE**.

GitHub: https://github.com/RhanielRodri
