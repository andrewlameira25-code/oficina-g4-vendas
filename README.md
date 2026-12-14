# 🏋️ Oficina G4 — Plataforma de Conversão, Suplementos & Embaixadores

[![Deploy Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel)](https://oficina-g4-vendas.vercel.app)
[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

Vitrine pública e motor de conversão oficial da **Academia Oficina G4** (Belém/PA), integrada em tempo real ao ERP proprietário **Orbit Care Panel**.

🔗 **Produção:** [oficina-g4-vendas.vercel.app](https://oficina-g4-vendas.vercel.app)

---

## 🌐 Páginas do Ecossistema (Multi-Page Build)

| Rota | Descrição | OpenGraph Dedicado |
| :--- | :--- | :---: |
| [`/`](https://oficina-g4-vendas.vercel.app) | **Landing Principal:** Planos presenciais, Consultoria Online 360°, Calculadora de IMC/Gasto Calórico, Mural Dinâmico de Embaixadores e Agendamento de Diária integrado ao painel. | ✅ |
| [`/suplementos`](https://oficina-g4-vendas.vercel.app/suplementos) | **Vitrine de Suplementos 100% Dinâmica:** Catálogo em tempo real alimentado pelo CMS do ERP (estoque ao vivo, badges de última unidade, lista de espera e combos com cálculo automático de economia). | ✅ |
| [`/embaixador`](https://oficina-g4-vendas.vercel.app/embaixador) | **Programa Embaixador G4:** Landing de captação isolada com contador regressivo, vagas atualizadas via API, níveis de recompensa e formulário direto para WhatsApp. | ✅ |

---

## ✨ Destaques Técnicos

- **Integração em Tempo Real com a API G4:**
  - `GET /api/produtos/publico` — Sincroniza catálogo, preços, fotos e status de estoque com refresh automático.
  - `GET /api/embaixadores/publico` — Alimenta o Mural de Embaixadores e o contador de vagas disponíveis.
  - `POST /api/visitas/publica` — Registra agendamentos de diária direto no painel administrativo com fallback instantâneo para WhatsApp.
- **Arquitetura Multi-Page no Vite + Vercel:** Entradas HTML independentes (`index.html`, `suplementos.html`, `embaixador.html`) garantindo previews ricos e exclusivos ao compartilhar links no WhatsApp e Instagram.
- **Tracking de Conversão Centralizado:** Monitoramento unificado de cliques em planos, pré-cadastro, consultoria e reservas.

---

## 🛠️ Stack Tecnológica

- **Core:** React 18, TypeScript 5.8, Vite 5
- **Estilização & UI:** Tailwind CSS 3.4, Lucide React
- **Deploy & Roteamento:** Vercel (`vercel.json` com rewrites multi-page)

---

## 💻 Executar Localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção (type-check + bundle)
npm run build
```

---

## 📚 Documentação Técnica

- [00 — Arquitetura e Landing Page de Vendas](./docs/00_ARQUITETURA_E_LANDING_VENDAS.md)
- [01 — Página de Suplementos Dinâmica (`/suplementos`)](./docs/01_PAGINA_SUPLEMENTOS_DINAMICA.md)

---

## 👤 Autor

**Andrew Lameira Batista** — Desenvolvedor Full-Stack | Criador do Ecossistema Oficina G4  
📍 Belém, PA • 🌐 [AL Design & Marketing](https://al-design-marketing.vercel.app) • 💬 [WhatsApp](https://wa.me/5591987642600)
