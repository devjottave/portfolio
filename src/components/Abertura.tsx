"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Papel = { grupo: 0 | 1 | 2; titulo: string; texto: string; x: number; y: number; giro: number };

const GRUPOS = [
  { nome: "Viagens", projeto: "monitor" },
  { nome: "Pedidos", projeto: "gestao" },
  { nome: "Publicações", projeto: "studio" },
];

const PAPEIS: Papel[] = [
  { grupo: 0, titulo: "Frota 014", texto: "Mafra, Chapecó", x: 40, y: 3, giro: -9 },
  { grupo: 1, titulo: "Mesa 12", texto: "2 tilápias, 1 suco", x: 4, y: 10, giro: 7 },
  { grupo: 2, titulo: "Terça", texto: "falta a legenda", x: 67, y: 9, giro: 11 },
  { grupo: 1, titulo: "Mesa 7", texto: "fechar a conta", x: 24, y: 26, giro: -13 },
  { grupo: 0, titulo: "Frota 027", texto: "volta vazio?", x: 56, y: 28, giro: 6 },
  { grupo: 2, titulo: "Ideia", texto: "atalhos do Git", x: 1, y: 40, giro: -6 },
  { grupo: 0, titulo: "Conferir", texto: "viagens de hoje", x: 68, y: 46, giro: -12 },
  { grupo: 1, titulo: "Estoque", texto: "batata acabando", x: 36, y: 48, giro: 10 },
  { grupo: 2, titulo: "18h", texto: "não esquecer", x: 11, y: 61, giro: 13 },
  { grupo: 1, titulo: "Bar", texto: "3 sucos, mesa 4", x: 62, y: 68, giro: 8 },
  { grupo: 0, titulo: "Ligar", texto: "motorista da 031", x: 33, y: 73, giro: -7 },
  { grupo: 2, titulo: "Imagem", texto: "refazer a capa", x: 1, y: 80, giro: -11 },
];

const linha = (indice: number) => PAPEIS.slice(0, indice).filter((p) => p.grupo === PAPEIS[indice].grupo).length;

export function Abertura({ abrir }: { abrir: (projeto: string) => void }) {
  const parado = useReducedMotion();
  const [emOrdem, setEmOrdem] = useState(false);
  const mesa = useRef<HTMLDivElement>(null);
  const mexeu = useRef(false);

  useEffect(() => {
    let espera: ReturnType<typeof setTimeout>;
    const observador = new IntersectionObserver(([item]) => {
      if (!item.isIntersecting) return;
      observador.disconnect();
      espera = setTimeout(() => !mexeu.current && setEmOrdem(true), 2200);
    }, { threshold: 0.6 });
    if (mesa.current) observador.observe(mesa.current);
    return () => { observador.disconnect(); clearTimeout(espera); };
  }, []);

  function alternar() {
    mexeu.current = true;
    setEmOrdem((v) => !v);
  }

  return (
    <section className="abertura" id="inicio">
      <div className="faixa">
        <div className="abertura-texto">
          <h1>Transformo rotina bagunçada em sistema que funciona.</h1>
          <p>
            Sou João Victor, estudante de Análise e Desenvolvimento de Sistemas na PUCPR. Observo como as pessoas
            trabalham, encontro o que toma tempo e crio a ferramenta que resolve.
          </p>
          <div className="botoes">
            <a className="botao cheio" href="#projetos">Testar os projetos</a>
            <a className="botao" href="#contato">Falar comigo</a>
          </div>
        </div>

        <div className="mesa-area">
          <div className="mesa" ref={mesa}>
            {GRUPOS.map((g, i) => (
              <motion.button
                key={g.nome}
                type="button"
                className={`gaveta cor-${i}`}
                style={{ left: `${i * 34}%` }}
                initial={false}
                animate={{ opacity: emOrdem ? 1 : 0, scaleY: emOrdem ? 1 : 0.94 }}
                transition={{ duration: parado ? 0 : 0.45, delay: emOrdem && !parado ? 0.25 : 0 }}
                tabIndex={emOrdem ? 0 : -1}
                aria-hidden={!emOrdem}
                onClick={() => emOrdem && abrir(g.projeto)}
              >
                <b>{g.nome}</b>
                <span>Abrir projeto</span>
              </motion.button>
            ))}
            {PAPEIS.map((p, i) => (
              <motion.div
                key={p.titulo}
                className={`papel cor-${p.grupo}`}
                drag={!emOrdem}
                dragConstraints={mesa}
                dragElastic={0.12}
                whileDrag={{ scale: 1.06, zIndex: 20 }}
                onDragStart={() => { mexeu.current = true; }}
                initial={false}
                animate={
                  emOrdem
                    ? { left: `${p.grupo * 34 + 2}%`, top: `${15 + linha(i) * 17.5}%`, rotate: 0, x: 0, y: 0 }
                    : { left: `${p.x}%`, top: `${p.y}%`, rotate: p.giro }
                }
                transition={parado ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 15, delay: i * 0.035 }}
                style={{ left: `${p.x}%`, top: `${p.y}%`, rotate: p.giro, pointerEvents: emOrdem ? "none" : "auto" }}
              >
                <b>{p.titulo}</b>
                <span>{p.texto}</span>
              </motion.div>
            ))}
          </div>
          <div className="mesa-rodape">
            <p>{emOrdem ? "Cada coisa no seu lugar. Toque numa coluna para abrir o projeto." : "Arraste os papéis ou deixe o sistema organizar."}</p>
            <button type="button" className="botao pequeno" onClick={alternar}>{emOrdem ? "Bagunçar" : "Organizar"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
