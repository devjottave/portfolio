"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const PASSOS = [
  { ano: "2021", titulo: "Indústria", texto: "Aprendiz de inspeção de qualidade, com formação no SENAI." },
  { ano: "2022", titulo: "Serviço público", texto: "Estágio com apoio às rotinas administrativas." },
  { ano: "2023", titulo: "Supermercado", texto: "Caixa e reposição, com atendimento ao público." },
  { ano: "2024", titulo: "Análise e Desenvolvimento de Sistemas", texto: "Início do curso na PUCPR.", ramo: true },
  { ano: "2024", titulo: "Estoque", texto: "Recebimento, separação e expedição de mercadorias." },
  { ano: "2026", titulo: "Operação", texto: "Rotas e atendimentos numa empresa de guincho. Aqui nasceu o monitor de viagens." },
  { ano: "2027", titulo: "Formatura", texto: "Conclusão prevista para o primeiro semestre.", ramo: true },
];
const ALTURA = 102;
const y = (i: number) => 14 + i * ALTURA;
const TRONCO = `M14 ${y(0)}V${y(6)}`;
const RAMO = `M14 ${y(2) + 20}C14 ${y(3) - 26} 42 ${y(3) - 40} 42 ${y(3)}V${y(6)}`;

export function Trajetoria() {
  const ref = useRef<HTMLDivElement>(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.65"] });
  const suave = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });
  const desenho = { pathLength: parado ? 1 : suave };
  return (
    <div className="trajetoria" ref={ref}>
      <svg width="56" height={y(6) + 14} aria-hidden="true">
        <path d={TRONCO} className="base" /><path d={RAMO} className="base" />
        <motion.path d={TRONCO} className="tronco" style={desenho} />
        <motion.path d={RAMO} className="ramo" style={desenho} />
        {PASSOS.map((p, i) => <circle key={i} cx={p.ramo ? 42 : 14} cy={y(i)} r="6" className={p.ramo ? "no-ramo" : "no"} />)}
      </svg>
      <ol>
        {PASSOS.map((p, i) => (
          <li key={i} style={{ height: ALTURA }}><b>{p.ano}</b><div><h3>{p.titulo}</h3><p>{p.texto}</p></div></li>
        ))}
      </ol>
    </div>
  );
}
