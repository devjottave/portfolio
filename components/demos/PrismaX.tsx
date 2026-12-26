"use client";

import { motion } from "framer-motion";
import { AppWindow, Battery, CalendarDays, Folder, Globe, Image as Picture, LayoutGrid, Music, Pause, Play, Search, Settings, SkipBack, SkipForward, Volume2, Wifi } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { horaAtual } from "@/data/formato";
import { useDemo } from "./useDemo";

type System = "windows" | "mac" | "linux";

const systems: { id: System; name: string }[] = [
  { id: "windows", name: "Windows" },
  { id: "mac", name: "Mac" },
  { id: "linux", name: "Linux" },
];
const accents = ["#1FD6C1", "#2F7DF6", "#8257F5", "#F2762E", "#E5488D"];
const apps = [
  { Icon: Folder, color: "#F5B83D" },
  { Icon: Globe, color: "#3B8BEB" },
  { Icon: Music, color: "#E5488D" },
  { Icon: Picture, color: "#22A06B" },
  { Icon: CalendarDays, color: "#EB5757" },
  { Icon: Settings, color: "#6B7280" },
];

export function PrismaX() {
  const { t } = useDemo();
  const p = t.prismax;
  const [system, setSystem] = useState<System>("mac");
  const [accent, setAccent] = useState(accents[0]);
  const [dark, setDark] = useState(true);
  const [clear, setClear] = useState(true);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  const [widgets, setWidgets] = useState(true);
  const [playing, setPlaying] = useState(true);

  const bar = cn("backdrop-blur-md transition-colors", dark ? (clear ? "bg-black/35 text-white" : "bg-[#17171d] text-white") : clear ? "bg-white/50 text-[#17171d]" : "bg-white text-[#17171d]");
  const vertical = system === "linux";
  const widget = cn("rounded-[20px] p-4 shadow-xl backdrop-blur-md", dark ? "bg-[#202024]/85 text-white" : "bg-white/80 text-[#17171d]");
  const Tocar = playing ? Pause : Play;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
      <div className="relative h-[400px] overflow-hidden rounded-2xl border sm:h-[500px]" style={{ background: `radial-gradient(120% 90% at 15% 0%, ${accent}, transparent 65%), radial-gradient(90% 100% at 100% 100%, ${accent}aa, transparent 60%), ${dark ? "#14141c" : "#dfe3f0"}` }}>
        {system !== "windows" && (
          <motion.div key={`top-${system}`} initial={{ y: -40 }} animate={{ y: 0 }} className={cn("absolute inset-x-0 top-0 z-10 flex h-8 items-center gap-4 px-4 text-xs font-medium", bar)}>
            <b>{system === "mac" ? p.apps[open] : p.atividades}</b>
            {system === "mac" && <span className="hidden gap-4 sm:flex">{p.menus.map((item) => <span key={item}>{item}</span>)}</span>}
            <span className={cn("flex items-center gap-3", system === "mac" ? "ml-auto" : "ml-auto")}><Wifi className="size-3.5" aria-hidden /><Volume2 className="size-3.5" aria-hidden /><Battery className="size-4" aria-hidden /><span suppressHydrationWarning>{horaAtual()}</span></span>
          </motion.div>
        )}

        <motion.div layout transition={{ type: "spring", stiffness: 240, damping: 28 }} className={cn("absolute w-[72%] max-w-[430px] overflow-hidden rounded-2xl shadow-2xl", dark ? "bg-[#1d1d25] text-white" : "bg-white text-[#17171d]", vertical ? "left-[22%] top-16" : "left-[14%] top-14")}>
          <div className={cn("flex h-10 items-center gap-2 px-4 text-[13px] font-medium", dark ? "bg-white/[.05]" : "bg-black/[.04]", system === "windows" && "flex-row-reverse")}>
            {system === "windows"
              ? <span className="flex gap-3 text-xs" aria-hidden><span>–</span><span>□</span><span>✕</span></span>
              : <span className={cn("flex gap-1.5", system === "linux" && "order-last")} aria-hidden>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <i key={c} className="size-3 rounded-full" style={{ background: system === "mac" ? c : accent }} />)}</span>}
            <span className="mx-auto">{p.apps[open]}</span>
          </div>
          <div className="grid grid-cols-3 gap-3 p-5">
            {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="h-14 rounded-lg" style={{ background: i === 0 ? accent : dark ? "#ffffff14" : "#17171d12" }} />)}
          </div>
        </motion.div>

        {widgets && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={cn("absolute right-4 hidden w-52 grid-cols-[minmax(0,1fr)] gap-3 sm:grid", system === "windows" ? "bottom-[72px]" : system === "mac" ? "bottom-[84px]" : "bottom-4")}>
            <div className={widget}>
              <span className="block text-4xl font-light tabular-nums" suppressHydrationWarning>{horaAtual()}</span>
              <span className="text-xs opacity-70">{p.widgetHora}</span>
            </div>
            <div className={widget}>
              <div className="relative h-24 overflow-hidden rounded-[14px]" style={{ background: `linear-gradient(135deg, ${accent}, #101418 78%)` }} aria-hidden>
                <motion.i className="absolute left-4 top-5 size-12 rounded-full bg-white/25" animate={playing ? { x: [0, 96, 0], y: [0, 14, 0] } : {}} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="truncate text-xs font-medium">{p.widgetVideo}</span>
                <span className="flex items-center gap-2">
                  <SkipBack className="size-3.5 fill-current" aria-hidden />
                  <button type="button" aria-label={playing ? p.pausar : p.tocar} onClick={() => setPlaying(!playing)} className="grid size-7 place-items-center rounded-full" style={{ background: accent, color: "#0c1413" }}><Tocar className="size-3.5 fill-current" aria-hidden /></button>
                  <SkipForward className="size-3.5 fill-current" aria-hidden />
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {menu && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className={cn("absolute z-20 w-60 rounded-2xl p-4 shadow-2xl", bar, clear && (dark ? "bg-black/70" : "bg-white/85"), vertical ? "left-20 top-12" : "inset-x-0 bottom-[76px] mx-auto")}>
            <span className={cn("flex h-9 items-center gap-2 rounded-lg px-3 text-[13px]", dark ? "bg-white/10" : "bg-black/5")}><Search className="size-4" aria-hidden />{p.buscar}</span>
            <span className="mt-4 grid grid-cols-3 gap-3">
              {apps.map(({ Icon, color }, i) => (
                <button key={color} type="button" onClick={() => { setOpen(i); setMenu(false); }} className="grid justify-items-center gap-1.5 text-[11px]"><i className="grid size-10 place-items-center rounded-xl text-white" style={{ background: color }}><Icon className="size-5" aria-hidden /></i>{p.apps[i]}</button>
              ))}
            </span>
          </motion.div>
        )}

        <motion.div
          key={system}
          initial={{ opacity: 0, x: vertical ? -60 : 0, y: vertical ? 0 : 60 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className={cn(
            "absolute z-10 flex items-center justify-center gap-2",
            bar,
            system === "windows" && "inset-x-0 bottom-0 h-14 px-4",
            system === "mac" && "bottom-3 left-1/2 -ml-[151px] w-[302px] rounded-2xl p-2 sm:-ml-[165px] sm:w-[330px]",
            vertical && "bottom-0 left-0 top-8 w-14 flex-col sm:w-16",
          )}
        >
          <motion.button type="button" aria-label={p.iniciar} aria-expanded={menu} whileHover={{ scale: 1.12 }} onClick={() => setMenu(!menu)} className="grid size-9 place-items-center rounded-xl" style={{ background: accent, color: accent === accents[0] ? "#0c1413" : "#fff" }}><LayoutGrid className="size-5" aria-hidden /></motion.button>
          {apps.map(({ Icon, color }, i) => (
            <motion.button key={color} type="button" aria-label={p.apps[i]} whileHover={system === "mac" ? { scale: 1.35, y: -9 } : { scale: 1.12 }} transition={{ type: "spring", stiffness: 380, damping: 20 }} onClick={() => { setOpen(i); setMenu(false); }} className="relative grid size-8 place-items-center rounded-[10px] text-white sm:size-9" style={{ background: color }}>
              <Icon className="size-[18px]" aria-hidden />
              {open === i && <i className={cn("absolute h-1 w-3 rounded-full", vertical ? "-left-2 h-3 w-1" : "-bottom-1.5")} style={{ background: system === "mac" ? "currentColor" : accent }} />}
            </motion.button>
          ))}
          {system === "windows" && <span className="absolute right-4 hidden items-center gap-2.5 text-xs sm:flex"><Wifi className="size-3.5" aria-hidden /><Volume2 className="size-3.5" aria-hidden /><span suppressHydrationWarning>{horaAtual()}</span></span>}
        </motion.div>
      </div>

      <div className="flex flex-col gap-6 rounded-2xl border bg-surface p-6">
        <fieldset>
          <legend className="mb-3 flex items-center gap-2 font-semibold"><AppWindow className="size-5 text-accent-text" aria-hidden />{p.estilo}</legend>
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {systems.map(({ id, name }) => (
              <button key={id} type="button" aria-pressed={system === id} onClick={() => { setSystem(id); setMenu(false); }} className={cn("min-h-11 rounded-xl border px-3 text-sm font-medium transition-colors hover:bg-muted", system === id && "border-accent bg-accent-soft text-accent-text hover:bg-accent-soft")}>{name}</button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-semibold">{p.cor}</legend>
          <div className="flex gap-2">
            {accents.map((color, i) => <button key={color} type="button" aria-label={`${p.cor} ${i + 1}`} aria-pressed={accent === color} onClick={() => setAccent(color)} className={cn("size-8 rounded-full ring-offset-2 ring-offset-[var(--surface)]", accent === color && "ring-2 ring-foreground")} style={{ background: color }} />)}
          </div>
        </fieldset>
        <div className="grid gap-3 text-[15px]">
          {([[p.escuro, dark, setDark], [p.transparente, clear, setClear], [p.widgets, widgets, setWidgets]] as const).map(([label, value, set]) => (
            <button key={label} type="button" role="switch" aria-checked={value} onClick={() => set(!value)} className="flex min-h-9 items-center justify-between gap-4 text-left">
              {label}
              <span className={cn("h-6 w-11 shrink-0 rounded-full p-0.5 transition-colors", value ? "bg-accent" : "bg-foreground/20")}><span className={cn("block size-5 rounded-full bg-white transition-transform", value && "translate-x-5")} /></span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
