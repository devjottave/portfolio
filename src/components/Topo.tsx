"use client";

import type { Idioma } from "@/data/textos";
import { usePreferencias } from "./Preferencias";

const IDIOMAS: { id: Idioma; nome: string }[] = [
  { id: "pt", nome: "Português" },
  { id: "en", nome: "English" },
  { id: "es", nome: "Español" },
];

export function Topo() {
  const { t, idioma, tema, mudarIdioma, mudarTema } = usePreferencias();
  const claro = tema === "claro";
  return (
    <header className="topo">
      <div className="faixa">
        <a href="#inicio" className="marca" aria-label="dev.jotta">dev<b>.jotta</b></a>
        <nav>
          <a href="#projetos">{t.menu.projetos}</a>
          <a href="#experiencia">{t.menu.experiencia}</a>
          <a href="#contato">{t.menu.contato}</a>
        </nav>
        <div className="ajustes">
          <div className="idiomas" role="group" aria-label={t.menu.idioma}>
            {IDIOMAS.map((i) => (
              <button key={i.id} type="button" lang={i.id} aria-label={i.nome} aria-pressed={idioma === i.id} onClick={() => mudarIdioma(i.id)}>{i.id.toUpperCase()}</button>
            ))}
          </div>
          <button type="button" className="tema" aria-label={claro ? t.menu.escuro : t.menu.claro} onClick={() => mudarTema(claro ? "escuro" : "claro")}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {claro ? <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z" fill="currentColor" /> : (
                <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4.200" /><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19" /></g>
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
