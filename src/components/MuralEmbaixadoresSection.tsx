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
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((emb) => {
            const inicial = (emb.nome || "G").trim().charAt(0).toUpperCase();
            const turmaLabel = (emb.turma || "1ª Turma").toUpperCase();
            const igClean = (emb.instagramHandle || "").trim().replace(/^@+/, "") || fallbackIg;
            const instagramUrl = `https://instagram.com/${encodeURIComponent(igClean)}`;

            return (
              <article
                key={emb.id}
                className="rounded-2xl border border-white/10 bg-[#121216] p-6 flex flex-col items-center text-center justify-between gap-4 transition-colors hover:border-[#FF6B00]/50"
              >
                <div className="flex flex-col items-center gap-3 w-full">
                  {/* Círculo simples */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FF6B00] bg-[#FF6B00]/10 font-display text-2xl font-bold text-[#FF6B00]">
                    {inicial}
                  </div>

                  {/* Turma */}
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF6B00]">
                    {turmaLabel} · EMBAIXADORES G4
                  </p>

                  {/* Nome */}
                  <h3 className="font-display text-lg font-bold uppercase leading-snug text-white">
                    {emb.nome}
                  </h3>

                  {/* @Instagram */}
                  <p className="text-xs font-medium text-zinc-400">@{igClean}</p>
                </div>

                {/* Botão único */}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF6B00]/45 bg-[#FF6B00]/10 hover:bg-[#FF6B00] py-2.5 px-4 text-xs font-black uppercase tracking-wider text-[#FF6B00] hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                  VER INSTAGRAM
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
