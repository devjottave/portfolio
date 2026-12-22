"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Post = { titulo: string; curto: string; paginas: string[]; legenda: string };

const POSTS: Post[] = [
  {
    titulo: "Comandos Git que salvam seu dia",
    curto: "Dicas de Git",
    paginas: ["Comandos Git que salvam seu dia", "git stash guarda o que você ainda não terminou", "git reset --soft HEAD~1 desfaz o último commit sem perder nada"],
    legenda: "Aquele commit errado, a troca de branch no meio do trabalho. Separei o que resolve as situações mais chatas.",
  },
  {
    titulo: "Seu CSS não precisa de tanta media query",
    curto: "Dicas de CSS",
    paginas: ["Seu CSS não precisa de tanta media query", "clamp() ajusta o tamanho entre um mínimo e um máximo", "auto-fit deixa a grade decidir quantas colunas cabem"],
    legenda: "Duas funções que deixam o layout se adaptar sozinho, com menos código para manter.",
  },
];
const DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export function Studio() {
  const parado = useReducedMotion();
  const [qual, setQual] = useState(0);
  const [pagina, setPagina] = useState(0);
  const [dia, setDia] = useState(1);
  const [agenda, setAgenda] = useState<Record<number, string>>({ 0: "Dicas de React" });
  const post = POSTS[qual];
  const agendado = agenda[dia] === post.curto;

  function aprovar() {
    setAgenda((atual) => ({ ...atual, [dia]: post.curto }));
  }

  function outro() {
    setQual((q) => (q + 1) % POSTS.length);
    setPagina(0);
  }

  function reiniciar() {
    setQual(0);
    setPagina(0);
    setDia(1);
    setAgenda({ 0: "Dicas de React" });
  }

  return (
    <div className="demo demo-studio">
      <div className={`post tema-${qual}`}>
        <span className="perfil"><i />dev.jotta</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`${qual}-${pagina}`}
            initial={parado ? false : { x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={parado ? { opacity: 0 } : { x: -40, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {post.paginas[pagina]}
          </motion.p>
        </AnimatePresence>
        <div className="paginas">
          {post.paginas.map((p, i) => <button key={p} type="button" aria-label={`Página ${i + 1}`} aria-pressed={pagina === i} onClick={() => setPagina(i)} />)}
        </div>
      </div>
      <div className="folha revisar">
        <h3>Revisar a publicação</h3>
        <p>{post.legenda}</p>
        <div className="botoes">
          <button type="button" className="botao cor" disabled={agendado} onClick={aprovar}>
            {agendado ? "Aprovado" : `Aprovar para ${DIAS[dia].toLowerCase()}`}
          </button>
          <button type="button" className="botao" onClick={outro}>Ver outro</button>
        </div>
      </div>
      <div className="folha semana">
        <div className="lista-topo">
          <h3>Semana, sempre às 18h</h3>
          <button type="button" className="ligacao" onClick={reiniciar}>Reiniciar</button>
        </div>
        <div className="dias">
          {DIAS.map((d, i) => (
            <button key={d} type="button" aria-pressed={dia === i} onClick={() => setDia(i)}>
              <b>{d}</b>
              {agenda[i] ? <motion.span key={agenda[i]} initial={parado ? false : { scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>{agenda[i]}</motion.span> : <span className="livre">Livre</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
