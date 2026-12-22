"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const BALOES = [
  { x: 70, y: 120, cor: "#e5484d" },
  { x: 205, y: 62, cor: "#3e63dd" },
  { x: 610, y: 74, cor: "#e5484d" },
  { x: 742, y: 138, cor: "#3e63dd" },
  { x: 860, y: 60, cor: "#e5484d" },
];

export function Jogo() {
  const parado = useReducedMotion();
  const [estourados, setEstourados] = useState<number[]>([]);
  const estourar = (i: number) => setEstourados((e) => (e.includes(i) ? e : [...e, i]));
  const fim = estourados.length === BALOES.length;

  return (
    <div className="demo demo-jogo">
      <svg viewBox="0 0 940 420" role="group" aria-label="Tanque inflável numa ilha, com balões para estourar">
        <path d="M0 330q60-16 118 0t118 0 118 0 118 0 118 0 118 0 118 0 118 0v90H0z" fill="#4fb3d9" />
        <ellipse cx="450" cy="352" rx="290" ry="40" fill="#f0d08a" />
        <ellipse cx="450" cy="340" rx="262" ry="31" fill="#77b255" />
        <motion.g animate={parado ? undefined : { y: [0, -9, 0] }} transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}>
          <rect x="480" y="156" width="150" height="32" rx="16" fill="#3f7d36" />
          <rect x="608" y="149" width="29" height="46" rx="14" fill="#2f6329" />
          <path d="M372 208c0-52 37-78 81-78s78 29 78 78z" fill="#56a047" />
          <path d="M401 171c8-19 25-27 44-28" stroke="#a5d99a" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="m455 143 8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="#fff" />
          <rect x="306" y="198" width="284" height="70" rx="35" fill="#56a047" />
          <path d="M338 218h102" stroke="#a5d99a" strokeWidth="9" strokeLinecap="round" />
          <rect x="289" y="250" width="318" height="70" rx="35" fill="#2f4a2c" />
          {[328, 389, 450, 511, 568].map((x) => (
            <g key={x}><circle cx={x} cy="285" r="23" fill="#56a047" /><circle cx={x - 6} cy="278" r="6" fill="#a5d99a" /></g>
          ))}
        </motion.g>
        <AnimatePresence>
          {BALOES.map((b, i) => !estourados.includes(i) && (
            <motion.g
              key={i}
              className="balao"
              role="button"
              tabIndex={0}
              aria-label={`Estourar balão ${i + 1}`}
              onClick={() => estourar(i)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); estourar(i); } }}
              initial={false}
              animate={parado ? undefined : { y: [0, -12, 0] }}
              exit={{ scale: 1.7, opacity: 0, transition: { duration: 0.16 } }}
              transition={{ duration: 2.6 + i * 0.35, repeat: Infinity, ease: "easeInOut" }}
            >
              <path d={`M${b.x} ${b.y + 38}q-12 30 4 62`} fill="none" stroke="#1b4d63" strokeWidth="2" />
              <ellipse cx={b.x} cy={b.y} rx="30" ry="37" fill={b.cor} />
              <path d={`m${b.x} ${b.y + 34}-7 10h14z`} fill={b.cor} />
              <ellipse cx={b.x - 10} cy={b.y - 14} rx="6" ry="10" fill="#fff" opacity=".55" />
            </motion.g>
          ))}
        </AnimatePresence>
      </svg>
      <div className="jogo-rodape">
        <p role="status">{fim ? "Todos estourados. No jogo, eles atiram de volta." : `Enquanto o jogo não chega, estoure os balões: ${estourados.length} de ${BALOES.length}.`}</p>
        {estourados.length > 0 && <button type="button" className="ligacao" onClick={() => setEstourados([])}>Encher de novo</button>}
      </div>
    </div>
  );
}
