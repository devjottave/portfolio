"use client";

import { motion } from "framer-motion";
import { Minus, Plus, Trash2, Trophy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useDemo } from "./useDemo";

type Partida = { id: number; placar: [number, number] };
const LIMITE = 12;

export function Truco() {
  const { t } = useDemo();
  const c = t.truco;
  const [pontos, setPontos] = useState<[number, number]>([7, 9]);
  const [historico, setHistorico] = useState<Partida[]>([{ id: 1, placar: [12, 8] }, { id: 2, placar: [5, 12] }]);
  const vencedor = pontos.findIndex((p) => p === LIMITE);
  const times = [c.nos, c.eles];

  function marcar(time: number, valor: number) {
    if (vencedor >= 0 && valor > 0) return;
    setPontos((atual) => atual.map((p, i) => (i === time ? Math.min(LIMITE, Math.max(0, p + valor)) : p)) as [number, number]);
  }
  function encerrar() {
    setHistorico((atual) => [{ id: Math.max(0, ...atual.map(({ id }) => id)) + 1, placar: pontos }, ...atual]);
    setPontos([0, 0]);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="rounded-2xl border bg-surface p-5 sm:p-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {times.map((time, i) => (
            <div key={time} className={cn("rounded-2xl border p-4 text-center transition-colors sm:p-6", vencedor === i ? "border-accent bg-accent-soft" : "bg-muted")}>
              <h3 className="flex items-center justify-center gap-2 text-lg font-semibold">{vencedor === i && <Trophy className="size-5 text-accent-text" aria-hidden />}{time}</h3>
              <motion.strong key={pontos[i]} initial={{ scale: 1.18 }} animate={{ scale: 1 }} className="my-2 block text-7xl font-semibold tabular-nums tracking-tight sm:my-4 sm:text-8xl" aria-live="polite">{pontos[i]}</motion.strong>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" aria-label={`${c.tirar}: ${time}`} disabled={!pontos[i]} onClick={() => marcar(i, -1)} className="grid min-h-12 place-items-center rounded-xl border bg-surface transition-colors hover:border-foreground/40 disabled:opacity-40"><Minus className="size-5" aria-hidden /></button>
                <button type="button" aria-label={`${c.somar}: ${time}`} disabled={vencedor >= 0} onClick={() => marcar(i, 1)} className="grid min-h-12 place-items-center rounded-xl border bg-surface transition-colors hover:border-foreground/40 disabled:opacity-40"><Plus className="size-5" aria-hidden /></button>
                <button type="button" disabled={vencedor >= 0} onClick={() => marcar(i, 3)} className="col-span-2 min-h-12 rounded-xl bg-accent font-semibold text-white transition-colors hover:bg-accent-strong disabled:opacity-40">Truco +3</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-medium">{vencedor >= 0 ? `${c.venceu} ${times[vencedor]}` : c.regra}</p>
          <button type="button" onClick={encerrar} className="min-h-11 rounded-full border border-foreground/25 px-5 text-[15px] font-medium transition-colors hover:bg-foreground/5">{vencedor >= 0 ? c.salvar : c.encerrar}</button>
        </div>
      </div>
      <div className="rounded-2xl border bg-surface p-6 sm:p-8">
        <h3 className="text-lg font-semibold">{c.historico}</h3>
        {!historico.length && <p className="mt-4 text-subtle">{c.vazio}</p>}
        <ul className="mt-3">
          {historico.map(({ id, placar }) => (
            <li key={id} className="flex items-center gap-4 border-b py-3 last:border-0">
              <span className="flex-1 text-[15px]">{c.partida} {id}</span>
              <b className="font-semibold tabular-nums">{placar[0]} x {placar[1]}</b>
              <button type="button" aria-label={`${c.excluir} ${id}`} onClick={() => setHistorico((atual) => atual.filter((h) => h.id !== id))} className="grid size-10 place-items-center rounded-lg text-subtle transition-colors hover:bg-muted hover:text-foreground"><Trash2 className="size-[18px]" aria-hidden /></button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
