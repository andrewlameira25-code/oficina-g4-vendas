# 00 — Arquitetura e Landing Page de Vendas (Oficina G4)

> **Guia Mestre do Site Público (`oficina-g4-vendas`)**
> **URL Produção**: `https://oficina-g4-vendas.vercel.app`
> **Última atualização**: 31/12/2026

---

## 1. Arquitetura Técnica
- **Stack**: React 18, TypeScript, Vite 5 (multi-page build), Tailwind CSS, Lucide Icons.
- **Hospedagem**: Vercel com rewrites multi-page em `vercel.json` + `vite.config.ts`:
  - `/` → `index.html` (Landing Principal — Planos Presenciais, Consultoria Online, Calculadora IMC, Mural dos Embaixadores e Agendamento de Diária)
  - `/suplementos` → `suplementos.html` (Catálogo de Suplementos isolado, sem link no menu principal, com OpenGraph exclusivo)
  - `/embaixador` → `embaixador.html` (Landing Page isolada do Projeto Embaixador G4 — 1ª Turma, contador regressivo até 10/12/2026, vagas dinâmicas e formulário direto para WhatsApp)
  - `/projeto60dias` (alias `/combo60dias`) → `projeto60dias.html` (Landing Page isolada da campanha **Combo Projeto 60 Dias** — inscrições até **10/01**, turma começa em **11/01**, **10 vagas**, layout editorial assimétrico sem elementos genéricos de IA, com fotos oficiais `og-projeto60dias.jpg`, `projeto60-pilares.jpg`, `projeto60-brindes.jpg` e `projeto60-personal.jpg`, Equipe com Karla Lameira (Personal Trainer) + Instrutores G4 + Suporte Oficial G4, FAQ e CTA Final `2x R$ 134,50` no boleto ou cartão 2x para WhatsApp `(91) 98764-2600`)
  - `/entrada` (alias `/entradag4`) → `entrada.html` (Landing Page isolada da oferta **Entrada G4 2027** para novos alunos — **1º mês R$ 65** de R$ 75, sem dupla, avaliação inicial + treino montado inclusos, **10 vagas**, continuidade em fevereiro no Trimestral `3x R$ 68`, CTA WhatsApp com palavra-chave `ENTRADA`, sem link no menu principal antes do lançamento)
- **Configuração Centralizada**: `src/lib/config.ts` (`G4_CONFIG`, `PLANOS_PRESENCIAIS`, `buildWhatsAppLink`).
- **Tracking de Conversão**: `src/lib/tracking.ts` (`trackConversion` disparando eventos de cliques em WhatsApp, Pré-Cadastro, Consultoria e Agendamento).

---

## 2. Estrutura e Regras de Conversão da Landing Principal (`src/App.tsx`)
1. **Identidade Visual Unificada (`/` e `/projeto60dias`)**:
   - Cabeçalho enxuto (`G4` + `Oficina G4`, 4 links diretos, 1 CTA WhatsApp + drawer mobile), Hero full-bleed no desktop e banner limpo no mobile, carrossel horizontal *swipe* (`snap-x`) no mobile convertendo para Bento Grid / 3 colunas no desktop, seção dedicada à **Comunidade G4 Movement** (`g4-movement-run.jpg` — Circuito Orlando Lobato 3km, 1 a 2x/mês, próximo evento **12/01 às 06:30**) e fotos reais da Oficina G4 (`hero-g4.jpg`, `espaco.jpg`, `suporte.jpg`, `cardio.jpg`, `manutencao.jpg`, `evolucao.jpg`).
2. **Diferenciais & Planos Presenciais**:
   - Dupla conversão por plano: **Criar Conta no Portal** (`https://g4-adm.vercel.app/cadastro?plano=...`) ou **Falar no WhatsApp**.
   - Planos exibidos (tabela atualizada 2027): Trimestral (`3x R$ 68`), Família (`R$ 65`), Mensal (`R$ 75`), Quinzenal (`R$ 45`), Semanal (`R$ 35`) e Diária (`R$ 15`).
3. **Consultoria Online 360° + Combo Emagrecimento em 60 Dias (`#consultoria`)**:
   - **Consultoria Online 360°**: **`R$ 80,00 / mês`** com selo **"Direto no WhatsApp"** (fechamento exclusivo via WhatsApp).
   - **Combo Emagrecimento em 60 Dias (Musculação + Consultoria 360°)**: **`2x R$ 134,50`** (mensalidade presencial + consultoria inclusos, pagamento via **Boleto ou Cartão em 2x**), direcionando para o WhatsApp oficial.
4. **Calculadora de IMC & Gasto Calórico (`src/components/ImcCalculator.tsx`)**:
   - Ferramenta interativa para engajamento e captura de leads.
5. **Mural Dinâmico dos Embaixadores G4 (`src/components/MuralEmbaixadoresSection.tsx`)**:
   - Consome `GET https://orbit-care-backend.onrender.com/api/embaixadores/publico` (`no-store`), exibe foto, turma, nível, Instagram e botão direto com o cupom pessoal (`/cadastro?cupom=SEUNOME10`), ocultando-se automaticamente enquanto não houver embaixadores publicados.
6. **Agendamento de Visita / Diária (`src/components/AgendarVisitaSection.tsx`)**:
   - Exibe endereço, **card de Horários de Funcionamento** e formulário rápido com CTA **`"Garantir minha diária de R$ 15"`**.
   - Envia diretamente para `POST https://orbit-care-backend.onrender.com/api/visitas/publica` (caindo na aba **Visitas** do painel) + fallback de confirmação imediata no WhatsApp.
6. **Canais Oficiais & WhatsApp Unificado**:
   - Divulga **exclusivamente 1 número principal** em todo o site e rodapé: **`(91) 98764-2600`** (evitando dispersão de atendimento).

---

## 3. Documentos Relacionados e Próxima Iteração
- [01_PAGINA_SUPLEMENTOS_DINAMICA.md](./01_PAGINA_SUPLEMENTOS_DINAMICA.md) — Documentação completa da subpágina `/suplementos` integrada ao CMS do painel.
- **Pendência planejada (Item B)**: Adicionar 2 fotos reais na seção **Onde Estamos** (fachada com a Sorveteria Labom visível + vista do 2º andar) assim que forem disponibilizadas pela gestão.


## 4. Landing Page Isolada — Projeto Embaixador G4 (`/embaixador`)
- **URL Produção**: `https://oficina-g4-vendas.vercel.app/embaixador` (isolada do menu principal, com `embaixador.html` + OpenGraph exclusivo).
- **Componente**: `src/pages/EmbaixadorSalesPage.tsx` (10 seções completas: Hero com contador regressivo até `10/12/2026` e vagas ao vivo via `GET /api/embaixadores/publico`, O que é, Requisitos, 3 Passos, Níveis 1/2/3, Regras claras, Suporte G4 com Grupo VIP + Cupom/Link Exclusivo, Formulário de 7 campos enviando direto ao WhatsApp `(91) 98764-2600` com tela de agradecimento, FAQ e Rodapé).
