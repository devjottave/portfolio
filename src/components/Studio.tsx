"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePreferencias } from "./Preferencias";

type Agenda = Record<number, number>;
const ANTIGO = -1;

export function Studio({ exemplo = false }: { exemplo?: boolean }) {
  const parado = useReducedMotion();
  const { t } = usePreferencias();
  const s = t.studio;
  const [qual, setQual] = useState(0);
  const [pagina, setPagina] = useState(0);
  const [dia, setDia] = useState(1);
  const [agenda, setAgenda] = useState<Agenda>(exemplo ? { 0: ANTIGO, 1: 0, 3: 1 } : { 0: ANTIGO });
  const post = s.posts[qual];
  const agendado = agenda[dia] === qual;

  function aprovar() {
    setAgenda((atual) => ({ ...atual, [dia]: qual }));
  }

  function outro() {
    setQual((q) => (q + 1) % s.posts.length);
    setPagina(0);
  }

  function reiniciar() {
    setQual(0);
    setPagina(0);
    setDia(1);
    setAgenda({ 0: ANTIGO });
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
          {post.paginas.map((p, i) => <button key={p} type="button" aria-label={`${s.pagina} ${i + 1}`} aria-pressed={pagina === i} onClick={() => setPagina(i)} />)}
        </div>
      </div>
      <div className="folha revisar">
        <h3>{s.revisar}</h3>
        <p>{post.legenda}</p>
        <div className="botoes">
          <button type="button" className="botao cor" disabled={agendado} onClick={aprovar}>
            {agendado ? s.aprovado : `${s.aprovar} ${s.dias[dia].toLowerCase()}`}
          </button>
          <button type="button" className="botao" onClick={outro}>{s.outro}</button>
        </div>
      </div>
      <div className="folha semana">
        <div className="lista-topo">
          <h3>{s.semana}</h3>
          <button type="button" className="ligacao" onClick={reiniciar}>{t.comum.reiniciar}</button>
        </div>
        <div className="dias">
          {s.dias.map((d, i) => (
            <button key={d} type="button" aria-pressed={dia === i} onClick={() => setDia(i)}>
              <b>{d}</b>
              {agenda[i] !== undefined ? <motion.span key={agenda[i]} initial={parado ? false : { scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>{agenda[i] === ANTIGO ? s.antigo : s.posts[agenda[i]].curto}</motion.span> : <span className="livre">{s.livre}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
