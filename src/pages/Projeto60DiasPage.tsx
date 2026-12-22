import { useState } from "react";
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
    titulo: "Dieta restritiva que não dura até quarta-feira",
    descricao:
      "Cardápios impossíveis para a sua rotina acabam em culpa e desistência logo na primeira semana.",
  },
  {
    numero: "03",
    titulo: "Falta de acompanhamento próximo no salão",
    descricao:
      "Receber uma ficha genérica e treinar sozinha sem ninguém corrigindo postura e carga.",
  },
];

const PILARES = [
  {
    numero: "1",
    titulo: "Treino direcionado e periodizado",
    tag: "Presencial + Portal",
    descricao:
      "Ficha montada para o seu objetivo (emagrecimento, definição, hipertrofia ou reabilitação), com progressão de carga e acompanhamento no Portal do Aluno.",
  },
  {
    numero: "2",
    titulo: "Rotina alimentar prática",
    tag: "Sem radicalismo",
    descricao:
      "Estratégia alimentar ajustada ao que você realmente come no dia a dia, para manter constância sem abrir mão da sua vida social.",
  },
  {
    numero: "3",
    titulo: "Suplementação com desconto exclusivo",
    tag: "Loja G4",
    descricao:
      "Participantes do Combo 60 Dias têm condição especial na loja da academia. Basta informar seu nome na recepção para garantir o desconto na hora.",
  },
  {
    numero: "4",
    titulo: "G4 Moviment ao ar livre",
    tag: "Comunidade",
    descricao:
      "Aulões, caminhadas, corridas e treinos funcionais em grupo para quebrar a rotina e manter o compromisso ativo até o fim do ciclo.",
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
      "A turma começa no dia 10 de Janeiro. O combo custa 2x R$ 134,50 (boleto ou cartão em 2x) com matrícula rápida direto pelo WhatsApp oficial.",
  },
];

export function Projeto60DiasPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-zinc-100 font-sans antialiased pb-20 md:pb-0">
      {/* Cabeçalho fixo enxuto */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0D]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-[#FF6B00] font-display text-base font-bold text-white">
              G4
            </span>
            <span className="font-display text-base font-semibold uppercase tracking-wider text-white">
              Oficina <span className="text-[#FF6B00]">G4</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-wider text-zinc-400">
            <a href="#metodo" className="transition-colors hover:text-white">
              O Método
            </a>
            <a href="#desafio" className="transition-colors hover:text-white">
              Desafio &amp; Brindes
            </a>
            <a href="#equipe" className="transition-colors hover:text-white">
              Equipe
            </a>
            <a href="#duvidas" className="transition-colors hover:text-white">
              Dúvidas
            </a>
          </nav>

          <a
            href={WA_HERO_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Header_WhatsApp")}
            className="rounded bg-[#FF6B00] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
          >
            Garantir vaga
          </a>
        </div>
      </header>

      {/* 1. HERO ASSIMÉTRICO (12 colunas) */}
      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 md:items-center md:py-20">
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
              <span className="text-[#FF6B00]">Combo Projeto 60 Dias</span>
              <span aria-hidden="true">/</span>
              <span>Início em 10 de Janeiro</span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl">
              60 dias de treino, dieta e acompanhamento de verdade.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Um ciclo fechado de dois meses na Oficina G4 para você parar de treinar no improviso. Inclui mensalidade presencial, periodização com Personal Trainer, rotina alimentar prática e os encontros do G4 Moviment.
            </p>

            <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                  Investimento do combo
                </p>
                <p className="mt-0.5 font-display text-3xl font-bold text-white">
                  2x <span className="text-[#FF6B00]">R$ 134,50</span>
                </p>
                <p className="text-xs text-zinc-400">Boleto ou cartão em 2x • Vagas limitadas</p>
              </div>

              <a
                href={WA_HERO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Hero_CTA")}
                className="inline-flex items-center justify-center gap-2 rounded bg-[#FF6B00] px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
              >
                <span>Fazer matrícula no WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-white/10 bg-[#141418]">
              <img
                src="/images/og-projeto60dias.jpg"
                alt="Combo Projeto 60 Dias — Oficina G4 Academia"
                className="aspect-square w-full object-cover"
              />
              <figcaption className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-xs text-zinc-400">
                <span>Turma de Janeiro • 60 dias</span>
                <span className="font-semibold text-white">Início: 10/01</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. IDENTIFICAÇÃO EM LISTA EDITORIAL */}
      <section className="bg-[#F5F4F0] py-16 text-zinc-900 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B00]">
              Por que a maioria desiste
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-zinc-950 sm:text-4xl">
              Você não precisa de mais uma segunda-feira. Precisa de direção.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Quando falta método e cobrança saudável, o treino vira obrigação solitária. O Projeto 60 Dias organiza o seu caminho do primeiro ao último dia.
            </p>
          </div>

          <div className="md:col-span-7">
            <ul className="divide-y divide-zinc-300 border-t border-b border-zinc-300">
              {DORES.map((dor) => (
                <li key={dor.numero} className="flex gap-5 py-5">
                  <span className="font-display text-lg font-bold text-[#FF6B00]">{dor.numero}</span>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-950">{dor.titulo}</h3>
                    <p className="mt-1 text-sm text-zinc-600">{dor.descricao}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. OS 4 PILARES DO MÉTODO */}
      <section id="metodo" className="bg-[#0B0B0D] py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B00]">
                O que está incluso
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">
                Quatro frentes trabalhando juntas pelos seus próximos 60 dias.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-sm leading-relaxed text-zinc-400">
                Tudo o que você precisa dentro e fora do salão, sem taxas escondidas e com acesso integral à estrutura da Oficina G4.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-lg border border-white/10">
                <img
                  src="/images/projeto60-pilares.jpg"
                  alt="Os 4 pilares do Combo Projeto 60 Dias — Treino, Dieta, Suplementação e G4 Moviment"
                  className="h-auto w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-zinc-500">
                Salão Oficina G4 — Seg a Sex: 06h30–12h e 15h–22h • Sáb: 08h–12h
              </p>
            </div>

            <div className="md:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              {PILARES.map((pilar) => (
                <div key={pilar.numero} className="py-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold uppercase text-white">
                      {pilar.numero}. {pilar.titulo}
                    </h3>
                    <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                      {pilar.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{pilar.descricao}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. DESAFIO & BRINDES */}
      <section id="desafio" className="border-t border-white/10 bg-[#121216] py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B00]">
                Meta dos 60 dias
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">
                Quem cumpre o combinado fecha o ciclo com brinde oficial.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Mantendo sua frequência nos treinos, participando dos encontros do{" "}
                <strong>G4 Moviment</strong> e realizando as avaliações do ciclo, você desbloqueia um benefício real ao final dos 60 dias:
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BRINDES.map((brinde) => (
                  <div
                    key={brinde}
                    className="rounded border border-white/10 bg-[#0B0B0D] px-4 py-3 text-sm font-medium text-zinc-200"
                  >
                    {brinde}
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-lg border border-white/10">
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

      {/* 5. EQUIPE REAL */}
      <section id="equipe" className="bg-white py-16 text-zinc-900 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-lg border border-zinc-200">
                <img
                  src="/images/projeto60-personal.jpg"
                  alt="Acompanhamento de Personal Trainer na Oficina G4"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B00]">
                Quem acompanha você
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-zinc-950 sm:text-4xl">
                Atendimento próximo de quem está no salão todos os dias.
              </h2>

              <div className="mt-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {EQUIPE.map((membro) => (
                  <div key={membro.nome} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-zinc-950">{membro.nome}</h3>
                      <span
                        className={`text-xs font-semibold uppercase tracking-wider ${
                          membro.destaque ? "text-[#FF6B00]" : "text-zinc-500"
                        }`}
                      >
                        {membro.cargo}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-600">{membro.descricao}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ + FECHAMENTO OBJETIVO */}
      <section id="duvidas" className="border-t border-zinc-200 bg-[#F5F4F0] py-16 text-zinc-900 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B00]">
              Dúvidas frequentes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-zinc-950">
              Antes de garantir sua vaga
            </h2>

            <div className="mt-7 divide-y divide-zinc-300 border-t border-b border-zinc-300">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.pergunta} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-zinc-950 sm:text-base"
                    >
                      <span>{item.pergunta}</span>
                      <span
                        className={`text-lg font-bold text-[#FF6B00] transition-transform ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{item.resposta}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-lg border border-zinc-800 bg-[#0B0B0D] p-7 text-white">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-400">
                <span>Turma de Janeiro</span>
                <span className="text-[#FF6B00]">Início: 10/01</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white">
                Combo Projeto 60 Dias
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                2 meses de academia presencial + periodização Personal + rotina alimentar + desconto em suplementos + G4 Moviment.
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400">Valor total parcelado</p>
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
                className="mt-6 flex w-full items-center justify-center gap-2 rounded bg-[#FF6B00] px-5 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#e55f00]"
              >
                <span>Garantir vaga pelo WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>

              <p className="mt-4 text-center text-xs text-zinc-500">
                {G4_CONFIG.endereco} • (91) 98764-2600
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0B0B0D] py-8 text-center text-xs text-zinc-500">
        <p className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-300">
          Oficina <span className="text-[#FF6B00]">G4</span> Academia
        </p>
        <p className="mt-1">{G4_CONFIG.endereco} • Início do ciclo: 10 de Janeiro</p>
      </footer>

      {/* Barra fixa mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0B0B0D]/95 p-3 backdrop-blur md:hidden">
        <a
          href={WA_FINAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Mobile_Sticky")}
          className="flex w-full items-center justify-center gap-2 rounded bg-[#FF6B00] py-3.5 text-xs font-semibold uppercase tracking-wider text-white"
        >
          <span>Garantir vaga (2x R$ 134,50)</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
