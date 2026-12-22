"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";

/** Pedaço da rota que liga uma seção à outra e se desenha conforme a rolagem. */
export function Trecho({ de, para, espelhado = false }: { de: string; para: string; espelhado?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  return (
    <div ref={ref} className="trecho" aria-hidden="true">
      <svg viewBox="0 0 400 260" style={espelhado ? { transform: "scaleX(-1)" } : undefined}>
        <circle cx="70" cy="18" r="7" />
        <motion.path
          d="M70 18C70 150 330 110 330 242"
          style={{ pathLength: parado ? 1 : scrollYProgress }}
        />
        <circle cx="330" cy="242" r="7" />
      </svg>
      <span className={espelhado ? "ponta de dir" : "ponta de"}>{de}</span>
      <span className={espelhado ? "ponta para esq" : "ponta para"}>{para}</span>
    </div>
  );
}
