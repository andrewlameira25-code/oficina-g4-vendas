import { useState } from "react";
import {
  Flame,
  Dumbbell,
  Utensils,
  Pill,
  Footprints,
  Trophy,
  ChevronDown,
  MessageCircle,
  MapPin,
  Phone,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  Gift,
  Users,
  ShieldCheck,
  CreditCard,
  Calendar,
} from "lucide-react";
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
  "Começa a dieta na segunda e desiste na quarta?",
  "Treina, treina, mas não vê o corpo mudar no espelho?",
  "Sente que treina sozinha e perde a motivação?",
];

const PILARES = [
  {
    numero: "1",
    emoji: "🏋️",
    icon: Dumbbell,
    titulo: "TREINO DIRECIONADO AO SEU PERFIL",
    descricao:
      "Esqueça treinos genéricos da internet. Você receberá uma periodização de 60 dias (dividida em 3 fases) baseada no seu objetivo: Emagrecimento, Hipertrofia, Longevidade ou Reabilitação.",
  },
  {
    numero: "2",
    emoji: "🍽️",
    icon: Utensils,
    titulo: "DIETA INDIVIDUAL E PRÁTICA",
    descricao:
      "Metas calóricas e de macronutrientes ajustadas para a sua rotina. Sem terrorismo nutricional, sem passar fome, com foco em resultados sustentáveis.",
  },
  {
    numero: "3",
    emoji: "💊",
    icon: Pill,
    titulo: "SUPLEMENTAÇÃO COM DESCONTO EXCLUSIVO",
    descricao:
      "Potencialize seus resultados com a suplementação certa. Participantes do COMBO 60 DIAS têm desconto especial na loja da G4. Sem códigos, sem complicação: basta chegar na recepção da academia e dizer o seu nome para garantir o desconto na hora.",
  },
  {
    numero: "4",
    emoji: "🏃‍♀️",
    icon: Footprints,
    titulo: "G4 MOVIMENT (TREINO FORA DAS 4 PAREDES)",
    descricao:
      "Eventos exclusivos de circuito, corrida e caminhada no bairro Orlando Lobato (3km). Foco em descontração, comunidade e queima calórica ao ar livre.",
  },
];

const BRINDES = [
  "Camiseta exclusiva",
  "Shaker G4",
  "Desconto em Suplementos",
  "Isenção de Matrícula para uma amiga",
];

const EQUIPE = [
  {
    iniciais: "KL",
    nome: "Karla Lameira",
    cargo: "Personal Trainer",
    descricao: "Personal Atleta • Periodização de treinos, acompanhamento técnico e suporte direto na sua evolução.",
    destaque: "bg-[#FF6B00] text-white",
  },
  {
    iniciais: "G4",
    nome: "Equipe de Instrutores G4",
    cargo: "Salão & Execução",
    descricao: "Correção de movimentos, ajustes de treino e suporte diário no salão.",
    destaque: "bg-zinc-900 text-[#FF6B00]",
  },
  {
    iniciais: "VIP",
    nome: "Suporte Oficial G4",
    cargo: "Acompanhamento & Comunidade",
    descricao: "Grupo exclusivo, acompanhamento das metas, eventos G4 Moviment e avaliações.",
    destaque: "bg-zinc-800 text-white",
  },
];

const FAQ_ITEMS = [
  {
    pergunta: "1. Preciso ser matriculada na Oficina G4 para participar?",
    resposta:
      "Sim! O Combo Projeto 60 Dias é exclusivo para alunas matriculadas na Oficina G4. Se você ainda não treina conosco, não se preocupe: sua matrícula e os 2 meses de mensalidade presencial já estão inclusos no Combo (2x R$ 134,50) — você faz tudo de uma vez pelo WhatsApp.",
  },
  {
    pergunta: "2. E se eu tiver uma lesão ou for iniciante?",
    resposta:
      "O treino é adaptado para o seu perfil (incluindo Reabilitação e Longevidade). A segurança e a execução correta vêm sempre em primeiro lugar.",
  },
  {
    pergunta: "3. Como funciona a matrícula e o pagamento?",
    resposta:
      "Tudo é feito de forma rápida e descomplicada pelo nosso atendimento oficial no WhatsApp. O Combo Projeto 60 Dias custa 2x de R$ 134,50 (mensalidade + consultoria inclusos), no boleto ou cartão em 2x.",
  },
];

export function Projeto60DiasPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#09090B] text-white pb-20 md:pb-0">
      {/* Barra superior minimalista */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF6B00] font-display text-lg font-bold text-white shadow-lg shadow-[#FF6B00]/25">
              G4
            </div>
            <div className="leading-none">
              <span className="block font-display text-base font-bold uppercase tracking-wider text-white">
                Oficina <span className="text-[#FF6B00]">G4</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                Combo Projeto 60 Dias
              </span>
            </div>
          </a>

          <a
            href={WA_HERO_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Header_WhatsApp")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF6B00] px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-white shadow-lg shadow-[#FF6B00]/20 transition-all hover:bg-[#E55F00]"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Garantir Minha Vaga</span>
            <span className="sm:hidden">Garantir Vaga</span>
          </a>
        </div>
      </header>

      {/* SEÇÃO 1: HERO / TOPO DA PÁGINA */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/cardio.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/85 via-[#09090B]/80 to-[#09090B]" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FF6B00]/25 blur-[130px]" />

        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/50 bg-[#FF6B00]/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
            <Flame className="h-3.5 w-3.5" />
            Combo Projeto 60 Dias • Oficina G4
          </div>

          <h1 className="font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl">
            <span className="text-[#FF6B00]">60 DIAS</span> PARA CONSTRUIR A MELHOR VERSÃO DE{" "}
            <span className="text-[#FF6B00]">VOCÊ MESMA.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            Chega de treinar sem direção. O <strong className="text-white">COMBO PROJETO 60 DIAS</strong> da Oficina G4 é o método completo com{" "}
            <strong className="text-white">treino, dieta, suplementação e eventos ao ar livre</strong> para você sair da inércia e ter resultados reais.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4">
            <div className="mx-auto mb-2 w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#FF6B00]/50 bg-[#121216] shadow-2xl shadow-[#FF6B00]/20">
              <img
                src="/images/og-projeto60dias.jpg"
                alt="Combo Projeto 60 Dias — Emagrecimento em 60 Dias Oficina G4"
                className="h-auto w-full object-cover"
              />
            </div>

            <a
              href={WA_HERO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Hero_CTA")}
              className="inline-flex w-full max-w-xl items-center justify-center gap-2.5 rounded-2xl bg-[#FF6B00] px-8 py-5 text-sm font-extrabold uppercase tracking-wide text-white shadow-2xl shadow-[#FF6B00]/35 transition-all hover:scale-[1.02] hover:bg-[#E55F00] sm:w-auto sm:text-base"
            >
              <span>👉 QUERO GARANTIR MINHA VAGA NO COMBO 60 DIAS</span>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </a>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FF6B00]" />
                Mensalidade + Consultoria 360° inclusos
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="h-4 w-4 text-[#FF6B00]" />
                2x R$ 134,50 no Boleto ou Cartão 2x
              </span>
              <span className="inline-flex items-center gap-1.5 text-white">
                <Calendar className="h-4 w-4 text-[#FF6B00]" />
                Início: 10 de Janeiro
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[#FF6B00]" />
                Vagas Limitadas
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 2: A DOR / IDENTIFICAÇÃO (Fundo Branco, Texto Preto) */}
      <section className="bg-white py-16 text-zinc-950 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              Identificação
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-zinc-950 sm:text-4xl">
              Você já se sentiu assim?
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {DORES.map((dor) => (
              <div
                key={dor}
                className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 shadow-sm"
              >
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-red-500" />
                <p className="text-sm font-semibold leading-relaxed text-zinc-800 sm:text-base">
                  {dor}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border-l-4 border-[#FF6B00] bg-zinc-950 p-6 text-center text-white shadow-xl sm:p-8">
            <p className="text-base leading-relaxed text-zinc-200 sm:text-lg">
              Se você respondeu <strong className="text-[#FF6B00]">"sim"</strong> para alguma dessas,{" "}
              <strong className="text-white">o problema não é você.</strong> O problema é a falta de um método e de uma comunidade que te empurre para frente.
            </p>
            <p className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-[#FF6B00] sm:text-2xl">
              É por isso que a Oficina G4 criou o COMBO PROJETO 60 DIAS.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO 3: A SOLUÇÃO / OS 4 PILARES (Fundo Preto, Texto Branco e Laranja) */}
      <section className="bg-[#09090B] py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              Método Completo em 4 Pilares
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              O QUE ESTÁ INCLUSO NO SEU COMBO?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Não é apenas uma ficha de treino. É um <strong className="text-white">ecossistema completo de transformação</strong>:
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PILARES.map((pilar) => {
              const Icon = pilar.icon;
              return (
                <article
                  key={pilar.numero}
                  className="group rounded-2xl border border-white/10 bg-[#121216] p-6 transition-all hover:border-[#FF6B00]/60 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF6B00]/15 text-[#FF6B00]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-3xl font-bold text-[#FF6B00]/40">
                      0{pilar.numero}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-white">
                    <span className="mr-1.5">{pilar.emoji}</span>
                    <span className="text-[#FF6B00]">{pilar.numero}.</span> {pilar.titulo}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {pilar.descricao}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: O DIFERENCIAL / GAMIFICAÇÃO (Fundo Laranja, Texto Preto) */}
      <section className="bg-[#FF6B00] py-16 text-zinc-950 md:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950 text-[#FF6B00] shadow-xl">
            <Trophy className="h-7 w-7" />
          </div>

          <h2 className="mt-5 font-display text-3xl font-bold uppercase tracking-tight text-zinc-950 sm:text-5xl">
            🏆 QUEM BATE A META, GANHA!
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-base font-medium leading-relaxed text-zinc-900 sm:text-lg">
            O <strong>COMBO 60 DIAS</strong> é um desafio de disciplina. Se você cumprir as regras do jogo (frequência nos treinos, participação nos eventos <strong>G4 MOVIMENT</strong> e avaliações), você garante um{" "}
            <strong className="underline decoration-zinc-950/60 underline-offset-4">
              BRINDE EXCLUSIVO DA ACADEMIA G4
            </strong>{" "}
            ao final do ciclo!
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BRINDES.map((brinde) => (
              <div
                key={brinde}
                className="flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-3.5 text-sm font-bold text-white shadow-lg"
              >
                <Gift className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                <span>{brinde}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 5: QUEM VAI TE ACOMPANHAR (Fundo Branco, Avatares arredondados da equipe) */}
      <section className="bg-white py-16 text-zinc-950 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              <Users className="h-4 w-4" />
              Time Oficial Oficina G4
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-zinc-950 sm:text-4xl">
              VOCÊ NÃO ESTÁ SOZINHA NESSA JORNADA
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {EQUIPE.map((membro) => (
              <div
                key={membro.nome}
                className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-center shadow-sm transition-all hover:border-[#FF6B00]/60 hover:shadow-md"
              >
                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-full font-display text-2xl font-bold shadow-lg ring-4 ring-[#FF6B00]/20 ${membro.destaque}`}
                >
                  {membro.iniciais}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold uppercase text-zinc-950">
                  {membro.nome}
                </h3>
                <span className="mt-1 rounded-full bg-[#FF6B00]/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                  {membro.cargo}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">{membro.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 6: PERGUNTAS FREQUENTES (Fundo Cinza Claro) */}
      <section className="bg-zinc-100 py-16 text-zinc-950 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              Tire suas dúvidas
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-zinc-950 sm:text-4xl">
              Ainda tem dúvidas?
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.pergunta}
                  className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-zinc-900 transition-colors hover:bg-zinc-50 sm:text-base"
                  >
                    <span>{item.pergunta}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#FF6B00] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-zinc-100 px-5 py-4 text-sm leading-relaxed text-zinc-600">
                      {item.resposta}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 7: CTA FINAL / RODAPÉ (Fundo Preto, Texto Branco) */}
      <section className="relative overflow-hidden bg-[#09090B] py-16 text-white md:py-24">
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#FF6B00]/20 blur-[130px]" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
            A DISCIPLINA DE HOJE É A <span className="text-[#FF6B00]">LIBERDADE DE AMANHÃ.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            As vagas para o <strong className="text-white">COMBO PROJETO 60 DIAS</strong> são limitadas para garantirmos a qualidade do acompanhamento. Não deixe para a próxima segunda-feira.
          </p>

          {/* Box de Investimento */}
          <div className="mx-auto mt-8 max-w-lg rounded-2xl border-2 border-[#FF6B00]/60 bg-gradient-to-b from-[#FF6B00]/15 via-[#121216] to-[#121216] p-6 shadow-2xl shadow-[#FF6B00]/15">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-[#FF6B00] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Combo Completo • 60 Dias
              </span>
              <span className="rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Início: 10 de Janeiro
              </span>
              <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Boleto ou Cartão 2x
              </span>
            </div>

            <div className="mt-4 flex items-baseline justify-center gap-2">
              <span className="font-display text-5xl font-bold text-[#FF6B00]">2x R$ 134,50</span>
            </div>
            <p className="mt-2 text-xs font-medium text-zinc-300 sm:text-sm">
              Mensalidade presencial na Oficina G4 + Consultoria Online 360° + Desconto Exclusivo em Suplementos + G4 Moviment inclusos.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Matrícula rápida direto pelo WhatsApp oficial
            </div>
          </div>

          <div className="mt-8">
            <a
              href={WA_FINAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_Final_CTA")}
              className="inline-flex w-full max-w-xl items-center justify-center gap-2.5 rounded-2xl bg-[#FF6B00] px-8 py-5 text-sm font-extrabold uppercase tracking-wide text-white shadow-2xl shadow-[#FF6B00]/35 transition-all hover:scale-[1.02] hover:bg-[#E55F00] sm:w-auto sm:text-base"
            >
              <span>👉 FALAR COM A EQUIPE G4 E PREENCHER A MATRÍCULA</span>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </a>
          </div>

          {/* Rodapé */}
          <footer className="mt-16 border-t border-white/10 pt-8 text-center">
            <p className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Oficina <span className="text-[#FF6B00]">G4</span> | Disciplina • Força • Comunidade
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-400 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#FF6B00]" />
                Belém, PA
              </span>
              <a
                href={WA_FINAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#FF6B00]"
              >
                <Phone className="h-4 w-4 text-[#FF6B00]" />
                {G4_CONFIG.whatsappPrincipalFormatado}
              </a>
            </div>
            <p className="mt-4 text-[11px] text-zinc-500">
              © {new Date().getFullYear()} Oficina G4 Academia. Todos os direitos reservados.
            </p>
          </footer>
        </div>
      </section>

      {/* Barra fixa mobile para máxima conversão no 4G/5G */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#09090B]/95 p-3 backdrop-blur-md md:hidden">
        <a
          href={WA_FINAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion("Lead_Consultoria", "Projeto60Dias_MobileBar_CTA")}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B00] py-3.5 text-center text-xs font-extrabold uppercase tracking-wide text-white shadow-lg shadow-[#FF6B00]/30"
        >
          <MessageCircle className="h-4 w-4" />
          Garantir Vaga • Combo 60 Dias (2x R$ 134,50)
        </a>
      </div>
    </div>
  );
}
