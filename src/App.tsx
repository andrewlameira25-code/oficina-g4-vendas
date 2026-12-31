import { useState } from "react";
import {
  MessageCircle,
  MapPin,
  Clock,
  Instagram,
  ChevronDown,
  ExternalLink,
  Smartphone,
  Menu,
  X,
  Phone,
} from "lucide-react";
import { G4_CONFIG, PLANOS_PRESENCIAIS, buildWhatsAppLink } from "./lib/config";
import { trackConversion } from "./lib/tracking";
import { ImcCalculator } from "./components/ImcCalculator";
import { AgendarVisitaSection } from "./components/AgendarVisitaSection";
import { MuralEmbaixadoresSection } from "./components/MuralEmbaixadoresSection";

const ESTRUTURA_CARDS = [
  {
    tag: "01 / Estrutura",
    titulo: "Mais espaço, menos espera",
    descricao:
      "Área de treino ampliada com layout inteligente para circulação fluida, sem perder tempo em fila.",
    imagem: "/images/espaco.jpg",
    span: "md:col-span-7 md:min-h-[380px]",
    imgClass: "object-center",
  },
  {
    tag: "02 / Salão",
    titulo: "Professores presentes",
    descricao:
      "Correção de movimento, ajuste de carga e suporte próximo desde o seu primeiro dia.",
    imagem: "/images/suporte.jpg",
    span: "md:col-span-5 md:min-h-[380px]",
    imgClass: "object-center",
  },
  {
    tag: "03 / Cardio & Queima",
    titulo: "Musculação + Cardio",
    descricao:
      "Queima de gordura com musculação inteligente adaptada ao seu nível e ritmo.",
    imagem: "/images/cardio.jpg",
    span: "md:col-span-5 md:min-h-[340px]",
    imgClass: "object-[50%_20%]",
  },
  {
    tag: "04 / Segurança & App",
    titulo: "Manutenção diária + Portal",
    descricao:
      "Revisão diária em todas as máquinas e ficha de treino no Portal do Aluno direto no celular.",
    imagem: "/images/manutencao.jpg",
    span: "md:col-span-7 md:min-h-[340px]",
    imgClass: "object-center",
  },
];

const ENTREGAVEIS_CONSULTORIA = [
  {
    num: "01",
    titulo: "Anamnese com Educador Físico",
    descricao: "Análise individual de objetivos, rotina, histórico de treino e restrições.",
  },
  {
    num: "02",
    titulo: "Protocolo de Treino Personalizado",
    descricao: "Musculação e cardio sob medida para seu tempo disponível, direto no celular.",
  },
  {
    num: "03",
    titulo: "Protocolo Alimentar",
    descricao: "Direcionamento alinhado ao seu treino para acelerar emagrecimento ou hipertrofia.",
  },
  {
    num: "04 & 05",
    titulo: "Avaliação Física + Chat Semanal",
    descricao: "Check-in semanal com o professor para ajustar cargas e acompanhar sua evolução.",
  },
];

const FAQ_ITEMS = [
  {
    pergunta: "Nunca treinei antes. Vou ter acompanhamento de verdade?",
    resposta:
      "Sim! Nossos professores ficam presentes no salão orientando execução, postura e evolução desde o primeiro dia, além de você ter sua ficha organizada no Portal do Aluno no celular.",
  },
  {
    pergunta: "A academia ajuda no emagrecimento? Tem área de cardio?",
    resposta:
      "Com certeza. Trabalhamos com foco total em Musculação, Cardio e Emagrecimento — a combinação mais eficiente para perder gordura mantendo firmeza muscular e saúde.",
  },
  {
    pergunta: "Como funciona a Consultoria Online G4? Preciso treinar na G4?",
    resposta:
      "Não precisa! A Consultoria Online funciona tanto para alunos presenciais da Oficina G4 quanto para quem treina em qualquer outra academia.",
  },
  {
    pergunta: "Como funciona o Plano Família (R$ 65,00)?",
    resposta:
      "No Plano Família, cada integrante da mesma família paga apenas R$ 65,00/mês com acesso completo à musculação, cardio e Portal do Aluno.",
  },
  {
    pergunta: "Posso fazer uma diária para conhecer antes de fechar plano?",
    resposta:
      "Sim! A Diária custa apenas R$ 15,00 para você testar as máquinas revisadas diariamente e sentir na prática o atendimento da equipe.",
  },
  {
    pergunta: "Quais formas de pagamento vocês aceitam?",
    resposta:
      "Aceitamos PIX (inclusive integrado ao Portal do Aluno), cartão e dinheiro diretamente na recepção.",
  },
];

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const consultoriaWaLink = buildWhatsAppLink(
    "Olá! Vi o site da Oficina G4 e quero consultar vagas para a Consultoria Online 360° (R$ 80,00/mês)."
  );

  const geralWaLink = buildWhatsAppLink(
    "Olá! Vim pelo site da Oficina G4 e gostaria de mais informações sobre os planos e horários."
  );

  return (
    <div id="topo" className="min-h-screen bg-[#09090B] text-zinc-100 font-sans antialiased pb-20 md:pb-0 selection:bg-[#FF6B00] selection:text-white">
      {/* Header Enxuto e Responsivo */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <a href="#topo" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF6B00] font-display text-sm font-bold text-white">
              G4
            </span>
            <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wider text-white">
              Oficina <span className="text-[#FF6B00]">G4</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            <a href="#diferenciais" className="transition-colors hover:text-white">
              Estrutura
            </a>
            <a href="#planos" className="transition-colors hover:text-white">
              Planos
            </a>
            <a
              href="/projeto60dias"
              onClick={() => trackConversion("Lead_Consultoria", "Header_Projeto60Dias")}
              className="text-[#FF6B00] transition-colors hover:text-white"
            >
              Projeto 60 Dias
            </a>
            <a href="#localizacao" className="transition-colors hover:text-white">
              Horários
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={geralWaLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("Lead_Presencial", "Header_WhatsApp")}
              className="hidden md:inline-flex rounded-full bg-[#FF6B00] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-zinc-200 md:hidden"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#111115] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-zinc-200">
              <a href="#diferenciais" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Estrutura
              </a>
              <a href="#planos" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Planos Presenciais
              </a>
              <a href="#consultoria" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Consultoria Online 360°
              </a>
              <a
                href="/projeto60dias"
                onClick={() => {
                  trackConversion("Lead_Consultoria", "MobileMenu_Projeto60Dias");
                  setMobileMenuOpen(false);
                }}
                className="py-1 font-bold text-[#FF6B00]"
              >
                Projeto 60 Dias (Turma 11/01)
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Dúvidas
              </a>
              <a href="#localizacao" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Endereço &amp; Horários
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 1. HERO FULL-BLEED DESKTOP + BANNER LIMPO MOBILE */}
      <section className="relative overflow-hidden border-b border-white/10 md:flex md:min-h-[82vh] md:items-center">
        <img
          src="/images/hero-g4.jpg"
          alt="Oficina G4 Academia"
          className="hidden md:block absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/85 to-[#09090B]/25" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/40" />

        {/* Mobile Hero Photo */}
        <div className="relative h-56 w-full overflow-hidden md:hidden">
          <img
            src="/images/hero-g4.jpg"
            alt="Oficina G4 Academia"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/25 to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 pt-4 sm:px-6 md:py-20">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              Musculação • Cardio • Coqueiro — Belém/PA
            </p>

            <h1 className="mt-2.5 font-display text-4xl font-bold uppercase leading-[1.0] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Treino sério, <span className="text-[#FF6B00]">acompanhamento real.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-lg">
              Na Oficina G4 você nunca treina sozinho. Estrutura ampliada, máquinas revisadas diariamente, professores no salão e seu treino no celular — a partir de <strong className="text-white">R$ 65/mês</strong>.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-[#FF6B00]/30 transition-all hover:bg-[#e55f00]"
              >
                <span>Ver Planos</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="/projeto60dias"
                onClick={() => trackConversion("Lead_Consultoria", "Hero_Projeto60Dias")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-colors hover:border-[#FF6B00]"
              >
                Projeto 60 Dias (Turma 11/01)
              </a>
            </div>

            {/* Métricas compactas em 3 colunas */}
            <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-[#141418]/90 p-4 backdrop-blur-md md:inline-grid md:gap-8 md:px-6">
              <div>
                <p className="font-display text-lg sm:text-2xl font-bold text-white">
                  R$ 65<span className="text-xs font-normal text-zinc-400">/mês</span>
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Família
                </p>
              </div>
              <div className="border-l border-white/10 pl-3 md:border-0 md:pl-0">
                <p className="font-display text-lg sm:text-2xl font-bold text-[#FF6B00]">R$ 15</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Diária
                </p>
              </div>
              <div className="border-l border-white/10 pl-3 md:border-0 md:pl-0">
                <p className="font-display text-lg sm:text-2xl font-bold text-white">06h30–22h</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Seg a Sex
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ESTRUTURA & DIFERENCIAIS (Swipe Mobile → Bento Grid Desktop) */}
      <section id="diferenciais" className="bg-[#0E0E12] py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                Estrutura Oficina G4
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Feita para quem quer constância.
              </h2>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 md:hidden">
              Deslize para explorar →
            </p>
            <p className="hidden md:block max-w-md text-sm leading-relaxed text-zinc-400">
              Resolvemos o que mais atrapalha quem treina: falta de orientação no salão, máquinas quebradas e falta de espaço.
            </p>
          </div>

          <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:mt-12 md:grid md:grid-cols-12 md:gap-6 md:overflow-visible md:pb-0">
            {ESTRUTURA_CARDS.map((card) => (
              <article
                key={card.titulo}
                className={`group relative w-[82vw] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/10 bg-[#141418] min-h-[290px] flex items-end md:w-auto ${card.span}`}
              >
                <img
                  src={card.imagem}
                  alt={card.titulo}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${card.imgClass}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-transparent" />
                <div className="relative p-6 sm:p-8">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6B00]">
                    {card.tag}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                    {card.titulo}
                  </h3>
                  <p className="mt-1.5 max-w-lg text-xs sm:text-sm leading-relaxed text-zinc-200">
                    {card.descricao}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PLANOS PRESENCIAIS (Swipe Mobile → Grid 3 cols Desktop) */}
      <section id="planos" className="bg-[#09090B] py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-2 md:mx-auto md:max-w-2xl md:text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              Planos Presenciais • Coqueiro
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Escolha seu plano
            </h2>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 md:hidden">
              Deslize para ver todos os planos →
            </p>
            <p className="hidden md:block text-sm text-zinc-400 sm:text-base">
              Valores transparentes, sem letra miúda. Crie sua conta no Portal para adiantar a matrícula ou chame no WhatsApp.
            </p>
          </div>

          <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:mt-12 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
            {PLANOS_PRESENCIAIS.map((plano) => (
              <div
                key={plano.id}
                className={`w-[82vw] shrink-0 snap-center flex flex-col justify-between rounded-2xl p-6 md:w-auto md:p-7 transition-transform md:hover:-translate-y-1 ${
                  plano.id === "trimestral"
                    ? "border-2 border-[#FF6B00] bg-[#141418] shadow-2xl shadow-[#FF6B00]/10"
                    : plano.featured
                    ? "border border-[#FF6B00]/50 bg-[#141418]"
                    : "border border-white/10 bg-[#141418]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      {plano.nome}
                    </h3>
                    {plano.destaque && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          plano.id === "trimestral"
                            ? "bg-[#FF6B00] text-white"
                            : "bg-white/10 text-[#FF6B00]"
                        }`}
                      >
                        {plano.destaque}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{plano.subtitulo}</p>

                  <div className="my-5 border-y border-white/10 py-4">
                    <span
                      className={`font-display text-4xl font-bold ${
                        plano.featured ? "text-[#FF6B00]" : "text-white"
                      }`}
                    >
                      {plano.preco}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm text-zinc-300">
                    {plano.beneficios.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <a
                    href={`${G4_CONFIG.preCadastroUrl}?plano=${encodeURIComponent(plano.id)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversion("Lead_PreCadastro", `Plano_${plano.nome}`)}
                    className={`rounded-xl py-3 text-center text-xs font-bold uppercase tracking-wider transition-colors ${
                      plano.id === "trimestral"
                        ? "bg-[#FF6B00] text-white hover:bg-[#e55f00]"
                        : "bg-white text-zinc-950 hover:bg-zinc-200"
                    }`}
                  >
                    Criar Conta no Portal
                  </a>
                  <a
                    href={buildWhatsAppLink(plano.mensagemWhatsApp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversion("Lead_Presencial", `Plano_${plano.nome}`)}
                    className="rounded-xl border border-white/15 py-2.5 text-center text-xs font-semibold text-zinc-300 transition-colors hover:border-white/40"
                  >
                    Falar no WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONSULTORIA 360° + BANNER PROJETO 60 DIAS */}
      <section id="consultoria" className="border-t border-white/10 bg-[#121216] py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                Acompanhamento 360°
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
                Consultoria Online Oficina G4
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Planejamento completo de treino e rotina alimentar — treinando na Oficina G4 ou em qualquer outra academia.
              </p>

              <div className="mt-6 flex items-baseline justify-between rounded-2xl border border-[#FF6B00]/40 bg-[#FF6B00]/10 px-5 py-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                    Investimento mensal
                  </p>
                  <p className="font-display text-3xl font-bold text-white">
                    R$ 80,00<span className="text-xs font-normal text-zinc-300">/mês</span>
                  </p>
                </div>
                <a
                  href={consultoriaWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversion("Lead_Consultoria", "Botao_ConsultarVagas")}
                  className="rounded-full bg-[#FF6B00] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#e55f00]"
                >
                  Consultar →
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {ENTREGAVEIS_CONSULTORIA.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border border-white/10 bg-[#18181D] p-5"
                >
                  <span className="text-xs font-bold text-[#FF6B00]">{item.num}</span>
                  <h3 className="mt-1 text-sm font-bold text-white">{item.titulo}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.descricao}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Banner Combo Projeto 60 Dias */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#FF6B00]/50 bg-gradient-to-r from-[#1D130C] via-[#141418] to-[#141418] p-6 sm:p-10">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                  Inscrições até 10/01 • Turma 11/01 • 10 vagas
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold uppercase text-white">
                  Combo Projeto 60 Dias
                </h3>
                <p className="mt-2 max-w-2xl text-xs sm:text-sm text-zinc-300">
                  2 meses de academia presencial + Consultoria 360° + desconto em suplementos + G4 Moviment.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div>
                  <p className="font-display text-3xl font-bold text-white">
                    2x <span className="text-[#FF6B00]">R$ 134,50</span>
                  </p>
                  <p className="text-[11px] text-zinc-400">Boleto ou cartão em 2x</p>
                </div>
                <a
                  href="/projeto60dias"
                  onClick={() => trackConversion("Lead_Consultoria", "Link_PaginaCompleta_Projeto60Dias")}
                  className="rounded-full bg-[#FF6B00] px-6 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
                >
                  Conhecer Projeto →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMUNIDADE G4 MOVEMENT (EVENTOS AO AR LIVRE) */}
      <section id="eventos" className="border-t border-white/10 bg-[#09090B] py-14 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#141418] shadow-2xl">
              <img
                src="/images/g4-movement-run.jpg"
                alt="Comunidade G4 Movement — Corrida e Caminhada 3km no Orlando Lobato"
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              Comunidade G4 Movement • Eventos ao Ar Livre
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
              Corrida e caminhada 3km no Orlando Lobato.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              A Oficina G4 vai além das paredes da academia. Realizamos encontros de corrida e caminhada ao ar livre de{" "}
              <strong className="text-white">1 a 2 vezes por mês</strong> para fortalecer sua constância, energia e comunidade.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#141418] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">Próximo encontro</p>
                <p className="mt-1 font-display text-xl font-bold text-white">12/01 às 06:30</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#141418] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">Circuito</p>
                <p className="mt-1 font-display text-xl font-bold text-white">Orlando Lobato • 3km</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#141418] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">Frequência</p>
                <p className="mt-1 font-display text-xl font-bold text-white">1 a 2x por mês</p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppLink("Olá! Quero confirmar minha participação no próximo G4 Movement (12/01 às 06:30 no Orlando Lobato).")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("Lead_Presencial", "G4Movement_ConfirmarPresenca")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
              >
                Confirmar Presença no WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMUNIDADE & CULTURA (Com foto real evolucao.jpg) */}
      <section className="border-t border-white/10 bg-[#09090B] py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#141418]">
              <img
                src="/images/evolucao.jpg"
                alt="Alunos e instrutor da Oficina G4"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              Comunidade Oficina G4
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
              Feita para quem está começando e para quem treina sério.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Seja na sua primeira semana de academia ou buscando evolução de carga, você tem suporte presencial no salão e acesso ao Portal do Aluno com ficha de treino, avaliações físicas e PIX direto pelo celular.
            </p>
          </div>
        </div>
      </section>

      {/* Ferramentas e Seções Dinâmicas Preservadas */}
      <ImcCalculator />
      <MuralEmbaixadoresSection />
      <AgendarVisitaSection />

      {/* 6. FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
            Tire suas dúvidas
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.pergunta}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#141418]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white transition-colors hover:bg-white/5 sm:text-base"
                >
                  <span>{item.pergunta}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#FF6B00] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/5 px-5 py-4 text-sm leading-relaxed text-zinc-300">
                    {item.resposta}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. LOCALIZAÇÃO & RODAPÉ */}
      <section id="localizacao" className="border-t border-white/10 bg-[#121216] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#18181D] p-6">
              <div className="flex items-center gap-2 text-[#FF6B00]">
                <MapPin className="h-4 w-4" />
                <p className="text-xs font-bold uppercase tracking-wider">Onde estamos</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{G4_CONFIG.endereco}</p>
              <a
                href={G4_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6B00] hover:underline"
              >
                Abrir no Google Maps <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#18181D] p-6">
              <div className="flex items-center gap-2 text-[#FF6B00]">
                <Clock className="h-4 w-4" />
                <p className="text-xs font-bold uppercase tracking-wider">Horário de Funcionamento</p>
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                {G4_CONFIG.horarios.map((h) => (
                  <li
                    key={h.dia}
                    className="flex items-center justify-between gap-2 border-b border-white/5 pb-1.5 last:border-0 last:pb-0"
                  >
                    <span className="text-zinc-400">{h.dia}</span>
                    <span className="font-semibold text-white">{h.hora}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#18181D] p-6">
              <div className="flex items-center gap-2 text-[#FF6B00]">
                <Phone className="h-4 w-4" />
                <p className="text-xs font-bold uppercase tracking-wider">Canais Oficiais</p>
              </div>
              <div className="mt-3 space-y-2.5 text-sm">
                <a
                  href={buildWhatsAppLink("Olá! Vim pelo site da Oficina G4.", G4_CONFIG.whatsappPrincipal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-zinc-200 hover:text-[#FF6B00]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FF6B00]" />
                  <span>WhatsApp: {G4_CONFIG.whatsappPrincipalFormatado}</span>
                </a>
                <a
                  href={G4_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-zinc-200 hover:text-[#FF6B00]"
                >
                  <Instagram className="h-4 w-4 text-[#FF6B00]" />
                  <span>{G4_CONFIG.instagramHandle}</span>
                </a>
                <a
                  href={G4_CONFIG.portalLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 pt-1 text-xs font-bold uppercase tracking-wider text-[#FF6B00] hover:underline"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>Já sou aluno — Acessar Portal</span>
                </a>
              </div>
            </div>
          </div>

          <footer className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-zinc-500">
            © {new Date().getFullYear()} Oficina G4 — Musculação, Cardio, Emagrecimento e Consultoria Online.
          </footer>
        </div>
      </section>

      {/* Botão Flutuante Desktop */}
      <a
        href={geralWaLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConversion("Lead_WhatsApp_Flutuante", "Botao_Flutuante")}
        aria-label="Falar no WhatsApp da Oficina G4"
        className="fixed bottom-6 right-6 z-50 hidden items-center gap-2 rounded-full bg-[#FF6B00] px-5 py-3.5 text-sm font-bold text-white shadow-2xl shadow-[#FF6B00]/30 transition-transform hover:scale-105 hover:bg-[#e55f00] md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" />
        WhatsApp G4
      </a>

      {/* Barra Fixa Mobile */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 border-t border-white/10 bg-[#09090B]/95 p-3 backdrop-blur-xl md:hidden">
        <a
          href={geralWaLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion("Lead_WhatsApp_Flutuante", "MobileBar_WhatsApp")}
          className="flex-1 rounded-full border border-white/20 py-3 text-center text-xs font-bold uppercase text-white"
        >
          WhatsApp
        </a>
        <a
          href={G4_CONFIG.preCadastroUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion("Lead_PreCadastro", "MobileBar_CriarConta")}
          className="flex-[1.4] rounded-full bg-[#FF6B00] py-3 text-center text-xs font-bold uppercase text-white"
        >
          Criar Conta
        </a>
      </div>
    </div>
  );
}
