import { useEffect, useState } from "react";
import { Award, Instagram } from "lucide-react";
import { G4_CONFIG } from "../lib/config";

interface EmbaixadorPublico {
  id: string;
  nome: string;
  turma: string;
  nivelAtual: number;
  cupomCodigo: string;
  instagramHandle?: string;
  bioPublica?: string;
  fotoPublicaUrl?: string | null;
}

const API_EMBAIXADORES_PUBLICO = "https://orbit-care-backend.onrender.com/api/embaixadores/publico";
const FRASE_HONRA_PADRAO =
  "Constância no treino, disciplina na rotina e orgulho em representar a cultura da Oficina G4.";

export function MuralEmbaixadoresSection() {
  const [lista, setLista] = useState<EmbaixadorPublico[]>([]);

  useEffect(() => {
    fetch(API_EMBAIXADORES_PUBLICO, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data)) {
          setLista(json.data);
        }
      })
      .catch(() => {});
  }, []);

  if (lista.length === 0) return null;

  const fallbackIg = G4_CONFIG.instagramHandle.replace(/^@+/, "");

  return (
    <section id="embaixadores" className="border-t border-white/10 bg-[#09090B] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
            <Award className="h-4 w-4" />
            Comunidade Oficial • Time G4
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Mural dos Embaixadores G4
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Conheça os alunos que carregam o brasão e representam a disciplina da Oficina G4 todos os dias.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((emb) => {
            const inicial = (emb.nome || "G").trim().charAt(0).toUpperCase();
            const turmaLabel = (emb.turma || "1ª Turma").toUpperCase();
            const fraseHonra = (emb.bioPublica || "").trim() || FRASE_HONRA_PADRAO;
            const igClean = (emb.instagramHandle || "").trim().replace(/^@+/, "") || fallbackIg;
            const instagramUrl = `https://instagram.com/${encodeURIComponent(igClean)}`;

            return (
              <article
                key={emb.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#16161B] via-[#121216] to-[#0D0D10] p-6 flex flex-col items-center text-center justify-between gap-5 transition-all hover:border-[#FF6B00]/60 hover:shadow-[0_0_30px_rgba(255,107,0,0.12)]"
              >
                {/* Brilho sutil no topo */}
                <div className="pointer-events-none absolute -top-12 left-1/2 h-24 w-44 -translate-x-1/2 rounded-full bg-[#FF6B00]/15 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />

                <div className="relative flex flex-col items-center gap-4 w-full">
                  {/* Brasão (inicial laranja) */}
                  <div className="relative flex h-20 w-20 items-center justify-center">
                    <svg
                      viewBox="0 0 80 88"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute inset-0 h-full w-full drop-shadow-[0_0_12px_rgba(255,107,0,0.3)]"
                      aria-hidden="true"
                    >
                      <path
                        d="M40 3L74 15V43C74 63.5 59.5 78.5 40 85C20.5 78.5 6 63.5 6 43V15L40 3Z"
                        fill="#111114"
                        stroke="#FF6B00"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M40 9L68 19V42.5C68 59.8 55.8 72.5 40 78.2C24.2 72.5 12 59.8 12 42.5V19L40 9Z"
                        fill="#FF6B00"
                        fillOpacity="0.08"
                        stroke="#FF6B00"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                      />
                    </svg>
                    <span className="relative font-display text-3xl font-black tracking-tight text-[#FF6B00]">
                      {inicial}
                    </span>
                  </div>

                  {/* Status */}
                  <span className="inline-flex items-center rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
                    EMBAIXADOR G4 · {turmaLabel}
                  </span>

                  {/* Nome + Frase de honra */}
                  <div className="space-y-2 w-full">
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white truncate">
                      {emb.nome}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 italic px-1">
                      “{fraseHonra}”
                    </p>
                  </div>
                </div>

                {/* CTA único: VER O INSTAGRAM */}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00]/10 hover:bg-[#FF6B00] py-3 px-4 text-xs font-black uppercase tracking-wider text-[#FF6B00] hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                  VER O INSTAGRAM
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
