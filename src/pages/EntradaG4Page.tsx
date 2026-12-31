import { ArrowLeft, CheckCircle2, ClipboardCheck, Dumbbell, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { G4_CONFIG, buildWhatsAppLink } from "../lib/config";
import { trackConversion } from "../lib/tracking";

const WA_ENTRADA_MSG =
  "ENTRADA — Olá! Vi a oferta Entrada G4 2027 (1º mês por R$ 65, 10 vagas) e quero garantir minha vaga como novo aluno.";
const WA_ENTRADA_URL = buildWhatsAppLink(WA_ENTRADA_MSG);

const INCLUSOS = [
  {
    icon: ClipboardCheck,
    titulo: "Avaliação Inicial Inclusa",
    descricao:
      "Mapeamento do seu momento atual, objetivos e limitações antes de começar para você treinar com direção desde o dia 1.",
  },
  {
    icon: Dumbbell,
    titulo: "Treino Montado para Você",
    descricao:
      "Ficha estruturada no celular de acordo com sua rotina e objetivo, sem depender de treino genérico.",
  },
  {
    icon: Users,
    titulo: "Sem Precisar de Dupla",
    descricao:
      "Você garante o valor de R$ 65 no 1º mês individualmente, sem depender de outra pessoa para fechar.",
  },
  {
    icon: ShieldCheck,
    titulo: "Professores no Salão",
    descricao:
      "Acompanhamento presencial constante na execução dos exercícios, correção de postura e evolução de carga.",
  },
];

const REGRAS_OFERTA = [
  "Oferta exclusiva para novos alunos na campanha Entrada G4 2027 (somente 10 vagas).",
  "1º mês presencial por R$ 65,00 (de R$ 75,00), sem necessidade de fechar em dupla.",
  "Inclui avaliação inicial e montagem de treino personalizada no aplicativo.",
  "Continuidade a partir de fevereiro no plano Trimestral (3x de R$ 68,00/mês) como padrão, ou outro plano vigente na recepção.",
  "Consulte disponibilidade de horários e condições de matrícula diretamente no WhatsApp oficial.",
];

export function EntradaG4Page() {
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

          <div className="flex items-center gap-3">
            <a
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar ao site
            </a>
            <a
              href={WA_ENTRADA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("Lead_Presencial", "EntradaG4_Header_WhatsApp")}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
            >
              <span>Enviar ENTRADA</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 py-12 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/40 bg-[#FF6B00]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              Campanha Janeiro 2027 • Somente 10 Vagas
            </span>

            <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.0] tracking-tight text-white sm:text-6xl">
              Comece 2027 na G4 por <span className="text-[#FF6B00]">R$ 65 no 1º mês.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-lg">
              Oferta <strong className="text-white">Entrada G4 2027</strong> para novos alunos: de{" "}
              <span className="line-through text-zinc-500">R$ 75</span> por{" "}
              <strong className="text-[#FF6B00]">R$ 65</strong> no primeiro mês, sem precisar de dupla, com avaliação inicial e treino montado inclusos.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={WA_ENTRADA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("Lead_Presencial", "EntradaG4_Hero_CTA")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-[#FF6B00]/30 transition-all hover:bg-[#e55f00]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Garantir Vaga (WhatsApp: ENTRADA)</span>
              </a>
              <a
                href="#inclusos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#FF6B00]"
              >
                Ver O Que Está Incluso
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-[#141418] p-4 md:inline-grid md:gap-8 md:px-6">
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-[#FF6B00]">R$ 65</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  1º Mês (de R$ 75)
                </p>
              </div>
              <div className="border-l border-white/10 pl-3 md:border-0 md:pl-0">
                <p className="font-display text-xl sm:text-2xl font-bold text-white">10 Vagas</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Novos alunos
                </p>
              </div>
              <div className="border-l border-white/10 pl-3 md:border-0 md:pl-0">
                <p className="font-display text-xl sm:text-2xl font-bold text-white">3x R$ 68</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Trimestral em Fev
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border-2 border-[#FF6B00] bg-[#141418] p-7 shadow-2xl shadow-[#FF6B00]/10">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400">
                <span>Entrada G4 2027</span>
                <span className="text-[#FF6B00]">10 Vagas Limitadas</span>
              </div>

              <div className="mt-4 border-b border-white/10 pb-5">
                <p className="text-xs text-zinc-400">1º mês para novos alunos</p>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="text-base line-through text-zinc-500">R$ 75</span>
                  <span className="font-display text-5xl font-bold text-white">
                    R$ <span className="text-[#FF6B00]">65</span>
                  </span>
                </div>
                <p className="mt-2 text-xs text-zinc-300">
                  Continuidade em fevereiro no plano Trimestral (<strong>3x de R$ 68</strong>) como padrão.
                </p>
              </div>

              <ul className="mt-5 space-y-3 text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>Sem precisar fechar em dupla</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>Avaliação inicial + treino montado inclusos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>Professores no salão acompanhando sua execução</span>
                </li>
              </ul>

              <a
                href={WA_ENTRADA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("Lead_Presencial", "EntradaG4_Card_CTA")}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
              >
                <span>Chamar no WhatsApp (ENTRADA)</span>
              </a>

              <p className="mt-4 text-center text-xs text-zinc-500">
                {G4_CONFIG.endereco} • {G4_CONFIG.whatsappPrincipalFormatado}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* O que está incluso */}
      <section id="inclusos" className="border-b border-white/10 bg-[#111115] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              O que você recebe
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
              Estrutura para começar do jeito certo
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUSOS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titulo}
                  className="rounded-2xl border border-white/10 bg-[#18181D] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF6B00]/15 text-[#FF6B00]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">{item.titulo}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.descricao}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#141418] p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Regras da Oferta Entrada G4 2027
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              {REGRAS_OFERTA.map((regra) => (
                <li key={regra} className="flex items-start gap-2">
                  <span className="text-[#FF6B00]">•</span>
                  <span>{regra}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="bg-[#09090B] py-8 text-center text-xs text-zinc-500">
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
