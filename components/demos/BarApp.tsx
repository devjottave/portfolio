"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { reais } from "@/data/formato";
import { cn } from "@/lib/utils";
import { useDemo } from "./useDemo";

const MAXIMO = 8;
const estilos = [
  { fundo: "#17130f", texto: "#fff6e6", destaque: "#ff8a1f" },
  { fundo: "#10264a", texto: "#ffffff", destaque: "#ffd24a" },
  { fundo: "#fbf4e6", texto: "#2a1c12", destaque: "#c8361d" },
];

export function BarApp() {
  const { t, idioma } = useDemo();
  const b = t.bar;
  const [pratos, setPratos] = useState<number[]>([0, 1, 2, 3, 4]);
  const [extras, setExtras] = useState<string[]>([]);
  const [novo, setNovo] = useState("");
  const [preco, setPreco] = useState(22);
  const [estilo, setEstilo] = useState(0);
  const cores = estilos[estilo];
  const lista = [...pratos.map((i) => ({ chave: `p${i}`, nome: b.pratos[i] })), ...extras.map((nome) => ({ chave: `e${nome}`, nome }))];
  const cheio = lista.length >= MAXIMO;

  function adicionar(e: FormEvent) {
    e.preventDefault();
    const nome = novo.trim().slice(0, 28);
    if (!nome || cheio || lista.some((p) => p.nome.toLowerCase() === nome.toLowerCase())) return;
    setExtras((atual) => [...atual, nome]);
    setNovo("");
  }
  function tirar(chave: string) {
    if (chave[0] === "p") setPratos((atual) => atual.filter((i) => `p${i}` !== chave));
    else setExtras((atual) => atual.filter((nome) => `e${nome}` !== chave));
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)]">
      <div className="rounded-2xl border bg-surface p-6 sm:p-8">
        <h3 className="text-lg font-semibold">{b.titulo}</h3>
        <form onSubmit={adicionar} className="mt-5 flex gap-2">
          <input value={novo} maxLength={28} onChange={(e) => setNovo(e.target.value)} aria-label={b.novo} placeholder={b.novo} className="h-12 min-w-0 flex-1 rounded-xl border bg-muted px-4 text-[15px]" />
          <button type="submit" disabled={cheio || !novo.trim()} aria-label={b.adicionar} className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-white transition-colors hover:bg-accent-strong disabled:opacity-40"><Plus className="size-5" aria-hidden /></button>
        </form>
        <ul className="mt-4">
          {lista.map(({ chave, nome }) => (
            <li key={chave} className="flex items-center justify-between border-b py-2 last:border-0">
              {nome}
              <button type="button" aria-label={`${b.tirar} ${nome}`} onClick={() => tirar(chave)} className="grid size-10 place-items-center rounded-lg text-subtle hover:bg-muted hover:text-foreground"><X className="size-[18px]" aria-hidden /></button>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-6 border-t pt-6 sm:grid-cols-2">
          <label className="text-sm text-subtle">{b.preco}<input type="number" min="0" max="999" value={preco} onChange={(e) => setPreco(Math.min(999, Math.max(0, Number(e.target.value) || 0)))} className="mt-2 h-12 w-full rounded-xl border bg-muted px-4 text-[15px] font-medium text-foreground" /></label>
          <fieldset>
            <legend className="mb-2 text-sm text-subtle">{b.visual}</legend>
            <div className="flex gap-2">
              {estilos.map((e, i) => <button key={e.fundo} type="button" aria-label={`${b.visual} ${i + 1}`} aria-pressed={estilo === i} onClick={() => setEstilo(i)} className={cn("grid h-12 flex-1 place-items-center rounded-xl border-2", estilo === i ? "border-accent" : "border-transparent")} style={{ background: e.fundo }}><i className="h-1.5 w-7 rounded-full" style={{ background: e.destaque }} /></button>)}
            </div>
          </fieldset>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[340px] self-start rounded-[38px] border-[7px] border-[#26262d] bg-[#26262d]">
        <motion.div animate={{ backgroundColor: cores.fundo, color: cores.texto }} className="flex aspect-[9/16] flex-col overflow-hidden rounded-[31px] px-7 py-9 text-center">
          <p className="text-sm font-medium" style={{ color: cores.destaque }}>{b.hoje}</p>
          <p className="mt-1 text-[34px] font-bold leading-none tracking-tight">{b.arte}</p>
          <i className="mx-auto mt-5 h-1 w-14 rounded-full" style={{ background: cores.destaque }} />
          <ul className="my-auto grid gap-2.5 py-4 text-[19px] font-medium leading-tight">
            <AnimatePresence initial={false}>
              {lista.map(({ chave, nome }) => <motion.li key={chave} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{nome}</motion.li>)}
            </AnimatePresence>
          </ul>
          <p className="mx-auto rounded-full px-6 py-2.5 text-2xl font-bold" style={{ background: cores.destaque, color: cores.fundo }}>{reais(preco, idioma)}</p>
        </motion.div>
      </div>
    </div>
  );
}
