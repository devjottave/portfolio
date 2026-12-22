"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Comandos } from "./Comandos";

const LINKS = [
  { id: "projetos", nome: "Projetos" },
  { id: "sobre", nome: "Sobre" },
  { id: "contato", nome: "Contato" },
];

export function Topo() {
  const [ativo, setAtivo] = useState("");

  useEffect(() => {
    const observador = new IntersectionObserver(
      (itens) => itens.forEach((i) => i.isIntersecting && setAtivo(i.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["inicio", ...LINKS.map((l) => l.id)].forEach((id) => {
      const secao = document.getElementById(id);
      if (secao) observador.observe(secao);
    });
    return () => observador.disconnect();
  }, []);

  return (
    <header className="topo">
      <a href="#inicio" className="marca" aria-label="dev.jotta, início">dev<b>.jotta</b></a>
      <nav aria-label="Seções">
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} aria-current={ativo === l.id ? "true" : undefined}>
            {ativo === l.id && <motion.span layoutId="marcador" className="marcador" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span>{l.nome}</span>
          </a>
        ))}
      </nav>
      <Comandos />
    </header>
  );
}
