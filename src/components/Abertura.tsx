"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CIDADES } from "@/data/mapa";
import { cidade, distanciaKm } from "@/data/rotas";
import { MapaVivo } from "./MapaVivo";

const LIMITES = [50, 100, 200, 300, 400];

function Linha({ n, children }: { n: number; children?: ReactNode }) {
  return <span className="linha" style={{ "--n": n } as CSSProperties}><span>{children}</span></span>;
}

export function Abertura() {
  const parado = useReducedMotion();
  const [de, setDe] = useState("Mafra");
  const [para, setPara] = useState("Florianópolis");
  const [limite, setLimite] = useState(100);
  const a = cidade(de);
  const b = cidade(para);
  const km = distanciaKm(a, b);
  const longa = km >= limite;

  const escolher = (nome: string, valor: string, mudar: (v: string) => void) => (
    <span className="valor c-texto" data-valor={`"${valor}"`}>
      <select aria-label={nome} value={valor} onChange={(e) => mudar(e.target.value)}>
        {CIDADES.map((c) => <option key={c.nome}>{c.nome}</option>)}
      </select>
    </span>
  );

  return (
    <section className="abertura" id="inicio">
      <div className="faixa">
        <div className="abertura-texto">
          <h1>Transformo trabalho manual em software.</h1>
          <p>
            Sou João Victor, desenvolvedor e estudante de Análise e Desenvolvimento de Sistemas na PUCPR. Crio sistemas
            web, automações e integrações para problemas que vejo de perto.
          </p>
          <div className="botoes">
            <a className="botao cheio" href="#projetos">Ver projetos</a>
            <a className="botao" href="#contato">Entrar em contato</a>
          </div>
        </div>

        <div className="ao-vivo">
          <MapaVivo a={a} b={b} alerta={longa} />
          <div className="janela editor">
            <div className="janela-topo"><span>monitor.ts</span><span className="dica">Mude os valores sublinhados</span></div>
            <div className="codigo digitando">
              <Linha n={0}><i className="c-chave">const</i> origem = {escolher("Origem", de, setDe)};</Linha>
              <Linha n={1}><i className="c-chave">const</i> destino = {escolher("Destino", para, setPara)};</Linha>
              <Linha n={2}><i className="c-chave">const</i> limite ={" "}
                <span className="valor c-numero" data-valor={limite}>
                  <select aria-label="Limite em quilômetros" value={limite} onChange={(e) => setLimite(Number(e.target.value))}>
                    {LIMITES.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </span>;
              </Linha>
              <Linha n={3} />
              <Linha n={4}><i className="c-chave">const</i> km = <i className="c-funcao">calcularRota</i>(origem, destino);</Linha>
              <Linha n={5}><i className="c-chave">if</i> (km &gt;= limite) <i className="c-funcao">avisar</i>(<i className="c-texto">{"`Viagem longa: ${km} km`"}</i>);</Linha>
            </div>
            <div className="saida" role="status">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={`${km}-${longa}`}
                  className={longa ? "aviso" : undefined}
                  initial={parado ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {de === para ? "Escolha duas cidades diferentes" : longa ? `Viagem longa: ${km} km` : `${km} km, nenhum aviso`}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
