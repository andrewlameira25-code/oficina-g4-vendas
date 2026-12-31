import { ArrowLeft, CheckCircle2, ChevronDown, ClipboardCheck, Dumbbell, Menu, MessageCircle, ShieldCheck, Users, X } from "lucide-react";
import { useState } from "react";
import { G4_CONFIG, buildWhatsAppLink } from "../lib/config";
import { trackConversion } from "../lib/tracking";

const WA_ENTRADA_MSG =
  "ENTRADA — Olá! Vi a oferta Entrada G4 2027 (1º mês por R$ 65, 10 vagas) e quero garantir minha vaga como novo aluno.";
const WA_ENTRADA_URL = buildWhatsAppLink(WA_ENTRADA_MSG);

const DIFERENCIAIS = [
  {
    numero: "01",
    titulo: "Sem depender de dupla",
    descricao:
      "Você garante o 1º mês por R$ 65 sozinho, sem precisar combinar horário ou depender de outra pessoa para fechar.",
  },
  {
    numero: "02",
    titulo: "Avaliação + treino montado",
    descricao:
      "Nada de chegar perdido no salão: você já começa com avaliação inicial e ficha estruturada para o seu objetivo.",
  },
  {
    numero: "03",
    titulo: "Acompanhamento real",
    descricao:
      "Instrutores presentes no salão corrigindo execução, ajustando cargas e ajudando você a manter constância.",
  },
];

const INCLUSOS = [
  {
    numero: "01",
    icon: ClipboardCheck,
    titulo: "Avaliação Inicial Inclusa",
    descricao:
      "Mapeamento do seu momento atual, objetivos e limitações antes de iniciar os treinos.",
  },
  {
    numero: "02",
    icon: Dumbbell,
    titulo: "Treino Montado no Celular",
    descricao:
      "Periodização prática e organizada de acordo com sua rotina e nível de experiência.",
  },
  {
    numero: "03",
    icon: Users,
    titulo: "1º Mês Individual por R$ 65",
    descricao:
      "De R$ 75 por R$ 65 na Entrada G4 2027, exclusivo para novos alunos (somente 10 vagas).",
  },
  {
    numero: "04",
    icon: ShieldCheck,
    titulo: "Continuidade Transparente",
    descricao:
      "A partir de fevereiro, continuidade no plano Trimestral (3x de R$ 68/mês) como padrão.",
  },
];

const REGRAS_OFERTA = [
  "Oferta exclusiva para novos alunos na campanha Entrada G4 2027 (somente 10 vagas).",
  "1º mês presencial por R$ 65,00 (de R$ 75,00), sem necessidade de fechar em dupla.",
  "Inclui avaliação inicial e montagem de treino personalizada.",
  "Continuidade a partir de fevereiro no plano Trimestral (3x de R$ 68,00/mês) como padrão, ou outro plano vigente na recepção.",
  "Consulte disponibilidade de horários e condições de matrícula diretamente no WhatsApp oficial.",
];

const FAQ_ENTRADA = [
  {
    pergunta: "Preciso fechar em dupla para pagar R$ 65?",
    resposta:
      "Não! A Entrada G4 2027 garante o valor de R$ 65 no 1º mês individualmente para novos alunos, sem depender de outra pessoa para fechar.",
  },
  {
    pergunta: "Como funciona a continuidade em fevereiro?",
    resposta:
      "Após o 1º mês promocional, a continuidade padrão segue no plano Trimestral (3x de R$ 68,00/mês), ou você pode escolher outro plano vigente na recepção (como o Mensal de R$ 75 ou o Família de R$ 65/mês).",
  },
  {
    pergunta: "Posso fazer uma aula experimental antes de fechar?",
    resposta:
      "Sim! Você pode solicitar uma aula experimental gratuita direto pelo nosso WhatsApp oficial para conhecer a estrutura e nossa equipe no salão antes de confirmar sua vaga.",
  },
  {
    pergunta: "Nunca treinei ou estou parado há muito tempo. Consigo acompanhar?",
    resposta:
      "Com certeza. A oferta já inclui avaliação inicial e montagem de treino personalizada para o seu nível, além dos professores no salão corrigindo sua execução diariamente.",
  },
];

export function EntradaG4Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 pb-24 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090B]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF6B00] font-display text-xl font-bold text-white shadow-lg shadow-[#FF6B00]/25">
              G4
            </div>
            <div className="leading-none">
              <span className="block font-display text-base font-bold uppercase tracking-wider text-white">
                Oficina <span className="text-[#FF6B00]">G4</span>
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                Entrada G4 2027
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            <a href="#diferenciais" className="transition-colors hover:text-white">
              Diferenciais
            </a>
            <a href="#inclusos" className="transition-colors hover:text-white">
              O que inclui
            </a>
            <a href="#oferta" className="transition-colors hover:text-white">
              Oferta R$ 65
            </a>
            <a href="/" className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" />
              Site G4
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={WA_ENTRADA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("Lead_Presencial", "EntradaG4_Header_WhatsApp")}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
            >
              Garantir Vaga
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
                Diferenciais
              </a>
              <a href="#inclusos" onClick={() => setMobileMenuOpen(false)} className="py-1">
                O que está incluso
              </a>
              <a href="#oferta" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Garantir Oferta R$ 65
              </a>
              <a href="/" className="py-1 text-zinc-400">
                ← Voltar ao site da Oficina G4
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 1. HERO FULL-BLEED DESKTOP + BANNER MOBILE */}
      <section className="relative overflow-hidden border-b border-white/10 md:flex md:min-h-[80vh] md:items-center">
        <img
          src="/images/hero-g4.jpg"
          alt="Entrada G4 2027 — Oficina G4 Academia"
          className="hidden md:block absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/90 to-[#09090B]/40" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/45" />

        {/* Mobile Hero Photo */}
        <div className="relative h-60 w-full overflow-hidden md:hidden">
          <img
            src="/images/suporte.jpg"
            alt="Acompanhamento presencial na Oficina G4"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 pb-12 pt-4 sm:px-6 md:grid-cols-12 md:items-center md:py-20">
          <div className="md:col-span-7">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              Entrada G4 2027 • Novos Alunos • Somente 10 Vagas
            </p>

            <h1 className="mt-2.5 font-display text-4xl font-bold uppercase leading-[1.0] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Seu 1º mês na G4 por <span className="text-[#FF6B00]">R$ 65, sem dupla.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-lg">
              Comece 2027 treinando com acompanhamento real: de{" "}
              <span className="line-through text-zinc-500">R$ 75</span> por{" "}
              <strong className="text-white">R$ 65 no 1º mês</strong>, já com avaliação inicial e treino montado inclusos.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={WA_ENTRADA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("Lead_Presencial", "EntradaG4_Hero_CTA")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-[#FF6B00]/30 transition-all hover:bg-[#e55f00]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Garantir Vaga (ENTRADA)</span>
              </a>
              <a
                href="#inclusos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-colors hover:border-[#FF6B00]"
              >
                Ver O Que Está Incluso
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-[#141418]/90 p-4 backdrop-blur-md md:inline-grid md:gap-8 md:px-6">
              <div>
                <p className="font-display text-lg sm:text-2xl font-bold text-[#FF6B00]">R$ 65</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  1º Mês (de R$ 75)
                </p>
              </div>
              <div className="border-l border-white/10 pl-3 md:border-0 md:pl-0">
                <p className="font-display text-lg sm:text-2xl font-bold text-white">10 Vagas</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Novos alunos
                </p>
              </div>
              <div className="border-l border-white/10 pl-3 md:border-0 md:pl-0">
                <p className="font-display text-lg sm:text-2xl font-bold text-white">3x R$ 68</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Trimestral Fev
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:block md:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#141418] shadow-2xl">
              <img
                src="/images/suporte.jpg"
                alt="Professores acompanhando alunos na Oficina G4"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/80 to-transparent p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                  Acompanhamento Real no Salão
                </p>
                <p className="mt-1 text-sm text-zinc-200">
                  Avaliação inicial + treino montado inclusos já no seu primeiro mês.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POR QUE COMEÇAR NA G4 (Swipe Mobile → Grid 3 Colunas Desktop) */}
      <section id="diferenciais" className="bg-[#0E0E12] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                Por que a Entrada G4 é diferente
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
                Preço justo sem abrir mão de acompanhamento.
              </h2>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 md:hidden">
              Deslize para ler →
            </p>
          </div>

          <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
            {DIFERENCIAIS.map((item) => (
              <div
                key={item.numero}
                className="w-[80vw] shrink-0 snap-center rounded-2xl border border-white/10 bg-[#141418] p-6 md:w-auto"
              >
                <span className="font-display text-xl font-bold text-[#FF6B00]">{item.numero}</span>
                <h3 className="mt-2 text-base font-bold text-white">{item.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ESTRUTURA REAL + O QUE ESTÁ INCLUSO */}
      <section id="inclusos" className="border-t border-white/10 bg-[#09090B] py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#141418] shadow-xl">
                <img
                  src="/images/espaco.jpg"
                  alt="Estrutura e equipamentos da Oficina G4"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#141418] shadow-xl">
                <img
                  src="/images/evolucao.jpg"
                  alt="Evolução e treino acompanhado na Oficina G4"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                O que você recebe na Entrada G4 2027
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-5xl">
                Tudo pronto para você começar do jeito certo.
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {INCLUSOS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.numero}
                      className="rounded-2xl border border-white/10 bg-[#141418] p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#FF6B00]">{item.numero}</span>
                        <Icon className="h-4 w-4 text-[#FF6B00]" />
                      </div>
                      <h3 className="mt-2 text-base font-bold text-white">{item.titulo}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {item.descricao}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ + OFERTA FINAL & REGRAS TRANSPARENTES */}
      <section id="oferta" className="border-t border-white/10 bg-[#111115] py-14 md:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              Dúvidas frequentes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
              Antes de garantir sua vaga
            </h2>

            <div className="mt-6 space-y-3">
              {FAQ_ENTRADA.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.pergunta}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-[#18181D]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white sm:text-base"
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

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#141418] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                Regras claras, sem letra miúda
              </p>
              <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-zinc-300">
                {REGRAS_OFERTA.map((regra) => (
                  <li key={regra} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                    <span>{regra}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border-2 border-[#FF6B00] bg-[#09090B] p-7 shadow-2xl shadow-[#FF6B00]/10">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400">
                <span>Entrada G4 2027</span>
                <span className="text-[#FF6B00]">Somente 10 Vagas</span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-bold uppercase text-white">
                1º Mês para Novos Alunos
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Sem dupla + avaliação inicial + treino montado + acompanhamento no salão.
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400">
                  De <span className="line-through">R$ 75,00</span> por
                </p>
                <p className="mt-1 font-display text-5xl font-bold text-white">
                  R$ <span className="text-[#FF6B00]">65,00</span>
                </p>
                <p className="mt-2 text-xs text-zinc-400">
                  Continuidade em fevereiro no plano Trimestral (<strong>3x de R$ 68,00</strong>) como padrão.
                </p>
              </div>

              <a
                href={WA_ENTRADA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("Lead_Presencial", "EntradaG4_Final_CTA")}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
              >
                <span>Garantir Vaga (WhatsApp: ENTRADA)</span>
                <span aria-hidden="true">→</span>
              </a>

              <p className="mt-4 text-center text-xs text-zinc-500">
                {G4_CONFIG.endereco} • {G4_CONFIG.whatsappPrincipalFormatado}
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#09090B] py-8 text-center text-xs text-zinc-500">
        <p className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-300">
          Oficina <span className="text-[#FF6B00]">G4</span> Academia
        </p>
        <p className="mt-1">
          {G4_CONFIG.endereco} • {G4_CONFIG.whatsappPrincipalFormatado}
        </p>
      </footer>

      {/* Barra Fixa Mobile */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#09090B]/95 p-3 backdrop-blur-xl md:hidden">
        <a
          href={WA_ENTRADA_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion("Lead_Presencial", "EntradaG4_Mobile_Sticky")}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] py-3.5 text-xs font-bold uppercase tracking-wider text-white"
        >
          <span>Garantir Entrada G4 (R$ 65 • ENTRADA)</span>
        </a>
      </div>
    </div>
  );
}
