import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { G4_CONFIG } from "../lib/config";
import { trackConversion } from "../lib/tracking";

const WA_HERO_URL =
  "https://wa.me/5591987642600?text=" +
  encodeURIComponent(
    "Olá! Quero saber mais sobre o COMBO PROJETO 60 DIAS e preencher meu formulário de matrícula."
  );

const WA_FINAL_URL =
  "https://wa.me/5591987642600?text=" +
  encodeURIComponent(
    "Olá! Quero garantir minha vaga no COMBO 60 DIAS. Pode me enviar o formulário de matrícula G4?"
  );

const DORES = [
  {
    numero: "01",
    titulo: "Treino sem evolução há meses",
    descricao:
      "Você vai para a academia, faz os mesmos aparelhos e sente que o corpo não responde mais.",
  },
  {
    numero: "02",
    titulo: "Dieta restritiva que não dura até quarta",
    descricao:
      "Cardápios impossíveis para a sua rotina acabam em culpa e desistência logo na primeira semana.",
  },
  {
    numero: "03",
    titulo: "Treinar sozinha sem acompanhamento",
    descricao:
      "Receber uma ficha genérica e não ter ninguém no salão corrigindo postura, carga e ritmo.",
  },
];

const PILARES = [
  {
    numero: "01",
    titulo: "Treino direcionado e periodizado",
    tag: "Presencial + Portal",
    descricao:
      "Ficha montada para o seu objetivo (emagrecimento, definição, hipertrofia ou reabilitação), com progressão de carga no Portal do Aluno.",
  },
  {
    numero: "02",
    titulo: "Rotina alimentar prática",
    tag: "Sem radicalismo",
    descricao:
      "Estratégia alimentar ajustada ao que você realmente come no dia a dia, para manter constância sem abrir mão da vida social.",
  },
  {
    numero: "03",
    titulo: "Suplementação com desconto",
    tag: "Loja G4",
    descricao:
      "Participantes do Combo 60 Dias têm condição especial na loja da academia. Basta informar seu nome na recepção.",
  },
  {
    numero: "04",
    titulo: "G4 Moviment ao ar livre",
    tag: "Comunidade",
    descricao:
      "Aulões, caminhadas, corridas e treinos funcionais em grupo para quebrar a rotina e manter o compromisso ativo.",
  },
];

const BRINDES = [
  "Camiseta exclusiva G4",
  "Shaker oficial G4",
  "Desconto extra em suplementos",
  "Isenção de matrícula para uma amiga",
];

const EQUIPE = [
  {
    nome: "Karla Lameira",
    cargo: "Personal Trainer",
    destaque: true,
    descricao:
      "Personal Atleta. Responsável pela periodização dos treinos, acompanhamento técnico e ajustes diretos na sua evolução.",
  },
  {
    nome: "Equipe de Instrutores G4",
    cargo: "Salão & Execução",
    destaque: false,
    descricao:
      "Correção de movimentos, segurança nas cargas e suporte presencial em todos os horários de treino.",
  },
  {
    nome: "Suporte Oficial G4",
    cargo: "Comunidade & Metas",
    destaque: false,
    descricao:
      "Grupo exclusivo do desafio, acompanhamento das avaliações físicas e organização dos encontros G4 Moviment.",
  },
];

const FAQ_ITEMS = [
  {
    pergunta: "1. Preciso já ser aluna da Oficina G4 para participar?",
    resposta:
      "Não necessariamente. Sua matrícula e os 2 meses de mensalidade presencial já estão inclusos no Combo (2x R$ 134,50). Quem já treina na G4 também pode aderir direto pelo WhatsApp.",
  },
  {
    pergunta: "2. E se eu for iniciante ou tiver alguma lesão?",
    resposta:
      "O treino é adaptado ao seu histórico e nível atual, incluindo protocolos de reabilitação e longevidade. A execução correta vem sempre antes da carga.",
  },
  {
    pergunta: "3. Como funciona o pagamento e quando começa?",
    resposta:
      "A turma começa no dia 11 de Janeiro. O combo custa 2x R$ 134,50 (boleto ou cartão em 2x) com matrícula rápida direto pelo WhatsApp oficial.",
  },
];

export function Projeto60DiasPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 font-sans antialiased pb-20 md:pb-0 selection:bg-[#FF6B00] selection:text-white">
      {/* Header Enxuto */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <a href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF6B00] font-display text-sm font-bold text-white">
              G4
            </span>
            <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wider text-white">
              Oficina <span className="text-[#FF6B00]">G4</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            <a href="#metodo" className="transition-colors hover:text-white">
              O Método
            </a>
            <a href="#desafio" className="transition-colors hover:text-white">
              Brindes
            </a>
            <a href="#equipe" className="transition-colors hover:text-white">
              Equipe
            </a>
            <a href="#duvidas" className="transition-colors hover:text-white">
              Dúvidas
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={WA_HERO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Header_WhatsApp")}
              className="hidden md:inline-flex rounded-full bg-[#FF6B00] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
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
              <a href="#metodo" onClick={() => setMobileMenuOpen(false)} className="py-1">
                O Método (4 Pilares)
              </a>
              <a href="#desafio" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Desafio &amp; Brindes
              </a>
              <a href="#equipe" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Equipe &amp; Personal
              </a>
              <a href="#duvidas" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Dúvidas Frequentes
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
          alt="Combo Projeto 60 Dias — Oficina G4 Academia"
          className="hidden md:block absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/88 to-[#09090B]/35" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/40" />

        {/* Mobile Hero Photo */}
        <div className="relative h-60 w-full overflow-hidden md:hidden">
          <img
            src="/images/og-projeto60dias.jpg"
            alt="Combo Projeto 60 Dias — Oficina G4"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/25 to-transparent" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 pb-12 pt-4 sm:px-6 md:grid-cols-12 md:items-center md:py-20">
          <div className="md:col-span-7">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              Combo Projeto 60 Dias • Inscrições até 10/01 • Turma 11/01
            </p>

            <h1 className="mt-2.5 font-display text-4xl font-bold uppercase leading-[1.0] tracking-tight text-white sm:text-6xl lg:text-7xl">
              60 dias de treino, dieta e <span className="text-[#FF6B00]">acompanhamento real.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-lg">
              Ciclo fechado de dois meses na Oficina G4 com mensalidade presencial, periodização com Personal Trainer, rotina alimentar prática e encontros do G4 Moviment.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={WA_HERO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Hero_CTA")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-[#FF6B00]/30 transition-all hover:bg-[#e55f00]"
              >
                <span>Garantir Vaga no WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#metodo"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-colors hover:border-[#FF6B00]"
              >
                Ver O Que Está Incluso
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-[#141418]/90 p-4 backdrop-blur-md md:inline-grid md:gap-8 md:px-6">
              <div>
                <p className="font-display text-lg sm:text-2xl font-bold text-[#FF6B00]">2x R$ 134,50</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Boleto / Cartão
                </p>
              </div>
              <div className="border-l border-white/10 pl-3 md:border-0 md:pl-0">
                <p className="font-display text-lg sm:text-2xl font-bold text-white">11/01</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Início
                </p>
              </div>
              <div className="border-l border-white/10 pl-3 md:border-0 md:pl-0">
                <p className="font-display text-lg sm:text-2xl font-bold text-white">60 Dias</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                  Ciclo completo
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:block md:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#141418] shadow-2xl">
              <img
                src="/images/og-projeto60dias.jpg"
                alt="Combo Projeto 60 Dias — Oficina G4"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. IDENTIFICAÇÃO (Swipe Mobile → Grid 3 Colunas Desktop) */}
      <section className="bg-[#0E0E12] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                Por que a maioria desiste
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
                Você não precisa de mais uma segunda-feira.
              </h2>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 md:hidden">
              Deslize para ler →
            </p>
          </div>

          <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
            {DORES.map((dor) => (
              <div
                key={dor.numero}
                className="w-[80vw] shrink-0 snap-center rounded-2xl border border-white/10 bg-[#141418] p-6 md:w-auto"
              >
                <span className="font-display text-xl font-bold text-[#FF6B00]">{dor.numero}</span>
                <h3 className="mt-2 text-base font-bold text-white">{dor.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{dor.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OS 4 PILARES (Com foto oficial projeto60-pilares.jpg) */}
      <section id="metodo" className="border-t border-white/10 bg-[#09090B] py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#141418]">
                <img
                  src="/images/projeto60-pilares.jpg"
                  alt="Os 4 pilares do Combo Projeto 60 Dias"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                O que está incluso no combo
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-5xl">
                Quatro frentes nos próximos 60 dias.
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {PILARES.map((pilar) => (
                  <div
                    key={pilar.numero}
                    className="rounded-2xl border border-white/10 bg-[#141418] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#FF6B00]">{pilar.numero}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                        {pilar.tag}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-white">{pilar.titulo}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {pilar.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DESAFIO & BRINDES (Com foto oficial projeto60-brindes.jpg) */}
      <section id="desafio" className="border-t border-white/10 bg-[#121216] py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                Meta dos 60 dias
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
                Quem cumpre o combinado fecha o ciclo com brinde oficial.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Regra oficial para bater a meta: <strong className="text-white">40 treinos</strong> +{" "}
                <strong className="text-white">2 eventos G4 Movement</strong> (Circuito Orlando Lobato 3km — próximo dia{" "}
                <strong className="text-[#FF6B00]">12/01 às 06:30</strong>) + avaliações inicial e final. Cumprindo o ciclo, você desbloqueia um benefício oficial:
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BRINDES.map((brinde) => (
                  <div
                    key={brinde}
                    className="rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-sm font-medium text-zinc-200"
                  >
                    • {brinde}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#141418]">
                <img
                  src="/images/projeto60-brindes.jpg"
                  alt="Brindes oficiais Oficina G4 — Shaker, Camiseta e Suplementos"
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EQUIPE REAL (Com foto oficial projeto60-personal.jpg) */}
      <section id="equipe" className="border-t border-white/10 bg-[#09090B] py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#141418]">
                <img
                  src="/images/projeto60-personal.jpg"
                  alt="Acompanhamento de Personal Trainer na Oficina G4"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                Quem acompanha você
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
                Atendimento próximo de quem está no salão todos os dias.
              </h2>

              <div className="mt-8 space-y-4">
                {EQUIPE.map((membro) => (
                  <div
                    key={membro.nome}
                    className={`rounded-2xl border p-5 ${
                      membro.destaque
                        ? "border-[#FF6B00]/50 bg-[#141418]"
                        : "border-white/10 bg-[#141418]"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-white">{membro.nome}</h3>
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          membro.destaque ? "text-[#FF6B00]" : "text-zinc-400"
                        }`}
                      >
                        {membro.cargo}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {membro.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ + BOX FINAL DE MATRÍCULA */}
      <section id="duvidas" className="border-t border-white/10 bg-[#121216] py-14 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              Dúvidas frequentes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white">
              Antes de garantir sua vaga
            </h2>

            <div className="mt-7 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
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
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border-2 border-[#FF6B00] bg-[#09090B] p-7 shadow-2xl shadow-[#FF6B00]/10">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400">
                <span>Turma de Janeiro • 10 vagas</span>
                <span className="text-[#FF6B00]">Início: 11/01</span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-bold uppercase text-white">
                Combo Projeto 60 Dias
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                2 meses de academia presencial + periodização Personal + rotina alimentar + desconto em suplementos + G4 Moviment.
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400">
                  Valor total parcelado
                </p>
                <p className="mt-1 font-display text-4xl font-bold text-white">
                  2x <span className="text-[#FF6B00]">R$ 134,50</span>
                </p>
                <p className="mt-1 text-xs text-zinc-400">No boleto ou cartão de crédito em 2x</p>
              </div>

              <a
                href={WA_FINAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Final_CTA")}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
              >
                <span>Garantir Vaga pelo WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>

              <p className="mt-4 text-center text-xs text-zinc-500">
                {G4_CONFIG.endereco} • (91) 98764-2600
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#09090B] py-8 text-center text-xs text-zinc-500">
        <p className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-300">
          Oficina <span className="text-[#FF6B00]">G4</span> Academia
        </p>
        <p className="mt-1">{G4_CONFIG.endereco} • Inscrições até 10/01 • Início da turma: 11/01 • 10 vagas</p>
      </footer>

      {/* Barra Fixa Mobile */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#09090B]/95 p-3 backdrop-blur-xl md:hidden">
        <a
          href={WA_FINAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Mobile_Sticky")}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] py-3.5 text-xs font-bold uppercase tracking-wider text-white"
        >
          <span>Garantir Vaga (2x R$ 134,50)</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
