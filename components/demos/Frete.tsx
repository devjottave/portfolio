"use client";

import { MapPin, Truck } from "lucide-react";
import { useState } from "react";
import { CIDADES } from "@/data/cidades";
import { reais } from "@/data/formato";
import { cidade, distanciaKm } from "@/data/rotas";
import { cn } from "@/lib/utils";
import { useDemo } from "./useDemo";

const nomes = CIDADES.map(({ nome }) => nome).sort((a, b) => a.localeCompare(b, "pt-BR"));
const campo = "mt-2 h-12 w-full rounded-xl border bg-muted px-4 text-[15px] font-medium text-foreground";
const distancia = (a: string, b: string) => (a === b ? 0 : distanciaKm(cidade(a), cidade(b)));

export function Frete() {
  const { t, idioma } = useDemo();
  const f = t.frete;
  const [saida, setSaida] = useState("Mafra");
  const [coleta, setColeta] = useState("Joinville");
  const [entrega, setEntrega] = useState("Lages");
  const [volta, setVolta] = useState(true);
  const [porKm, setPorKm] = useState(3.5);
  const [pedagio, setPedagio] = useState(38);

  const trechos = [
    { de: saida, para: coleta, km: distancia(saida, coleta) },
    { de: coleta, para: entrega, km: distancia(coleta, entrega) },
    ...(volta ? [{ de: entrega, para: saida, km: distancia(entrega, saida) }] : []),
  ];
  const total = trechos.reduce((soma, { km }) => soma + km, 0);
  const numero = (valor: string) => Math.min(9999, Math.max(0, Number(valor) || 0));

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="grid gap-5 rounded-2xl border bg-surface p-6 sm:grid-cols-2 sm:p-8">
        {([[f.saida, saida, setSaida], [f.coleta, coleta, setColeta], [f.entrega, entrega, setEntrega]] as const).map(([rotulo, valor, mudar]) => (
          <label key={rotulo} className="text-sm text-subtle first:sm:col-span-2">
            {rotulo}
            <select value={valor} onChange={(e) => mudar(e.target.value)} className={campo}>{nomes.map((nome) => <option key={nome}>{nome}</option>)}</select>
          </label>
        ))}
        <label className="text-sm text-subtle">{f.porKm}<input type="number" min="0" step="0.1" inputMode="decimal" value={porKm} onChange={(e) => setPorKm(numero(e.target.value))} className={campo} /></label>
        <label className="text-sm text-subtle">{f.pedagio}<input type="number" min="0" step="1" inputMode="decimal" value={pedagio} onChange={(e) => setPedagio(numero(e.target.value))} className={campo} /></label>
        <button type="button" role="switch" aria-checked={volta} onClick={() => setVolta(!volta)} className="flex min-h-11 items-center justify-between gap-4 text-left text-[15px] sm:col-span-2">
          {f.volta}
          <span className={cn("h-6 w-11 shrink-0 rounded-full p-0.5 transition-colors", volta ? "bg-accent" : "bg-foreground/20")}><span className={cn("block size-5 rounded-full bg-white transition-transform", volta && "translate-x-5")} /></span>
        </button>
      </div>
      <div className="flex flex-col rounded-2xl border bg-muted p-6 sm:p-8">
        <h3 className="flex items-center gap-2 text-lg font-semibold"><Truck className="size-5 text-accent-text" aria-hidden />{f.resumo}</h3>
        <ol className="mt-5 grid gap-4">
          {trechos.map(({ de, para, km }, i) => (
            <li key={i} className="flex items-center gap-3 text-[15px]"><MapPin className="size-4 shrink-0 text-accent-text" aria-hidden /><span className="flex-1">{de} {t.comum.ate} {para}</span><b className="font-semibold">{km} km</b></li>
          ))}
        </ol>
        <dl className="mt-6 grid gap-2 border-t pt-5 text-[15px]">
          <div className="flex justify-between"><dt className="text-subtle">{f.distancia}</dt><dd>{total} km</dd></div>
          <div className="flex justify-between"><dt className="text-subtle">{f.rodagem}</dt><dd>{reais(total * porKm, idioma)}</dd></div>
          <div className="flex justify-between"><dt className="text-subtle">{f.pedagios}</dt><dd>{reais(pedagio, idioma)}</dd></div>
        </dl>
        <p className="mt-auto pt-6 text-subtle">{f.total}<strong className="block text-4xl font-semibold tracking-tight text-foreground" aria-live="polite">{reais(total * porKm + pedagio, idioma)}</strong></p>
      </div>
    </div>
  );
}
