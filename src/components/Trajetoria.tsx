"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const PASSOS = [
  { ano: "2021", titulo: "Indústria", texto: "Aprendiz de inspeção de qualidade, com formação no SENAI." },
  { ano: "2022", titulo: "Serviço público", texto: "Estágio com apoio às rotinas administrativas." },
  { ano: "2023", titulo: "Supermercado", texto: "Caixa e reposição, com atendimento direto ao público." },
  { ano: "2024", titulo: "Estoque e faculdade", texto: "Trabalho no estoque e início do curso na PUCPR." },
  { ano: "2026", titulo: "Operação", texto: "Rotas, atendimentos e imprevistos numa empresa de guincho, onde o monitor de viagens nasceu." },
  { ano: "2027", titulo: "Formatura", texto: "Conclusão prevista para o primeiro semestre." },
];

export function Trajetoria() {
  const ref = useRef<HTMLOListElement>(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const suave = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <ol className="trajetoria" ref={ref}>
      <motion.span className="fio" aria-hidden="true" style={{ scaleY: parado ? 1 : suave }} />
      {PASSOS.map((p) => (
        <li key={p.ano}><b>{p.ano}</b><div><h3>{p.titulo}</h3><p>{p.texto}</p></div></li>
      ))}
    </ol>
  );
}
