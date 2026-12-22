"use client";

import { useRef, useState, type ComponentType, type ReactNode } from "react";
import { CODIGO_GESTAO, CODIGO_MONITOR, CODIGO_STUDIO } from "@/data/codigos";
import { Codigo } from "./Codigo";
import { Gestao } from "./Gestao";
import { Monitor } from "./Monitor";
import { usePreferencias } from "./Preferencias";
import { Previa } from "./Previa";
import { Studio } from "./Studio";
import { Tanktoons } from "./Tanktoons";

type Id = "monitor" | "gestao" | "studio" | "jogo";
type Projeto = { id: Id; codigo?: string; Demo: ComponentType; previa: ReactNode };

const PROJETOS: Projeto[] = [
  { id: "monitor", codigo: CODIGO_MONITOR, Demo: Monitor, previa: <Previa><Monitor exemplo /></Previa> },
  { id: "gestao", codigo: CODIGO_GESTAO, Demo: Gestao, previa: <Previa><Gestao exemplo /></Previa> },
  { id: "studio", codigo: CODIGO_STUDIO, Demo: Studio, previa: <Previa><Studio exemplo /></Previa> },
  { id: "jogo", Demo: Tanktoons, previa: <img src="/arena.webp" alt="" width={1142} height={456} loading="lazy" /> },
];

export function Projetos() {
  const { t } = usePreferencias();
  const r = t.rotulos;
  const janela = useRef<HTMLDialogElement>(null);
  const [aberto, setAberto] = useState<string | null>(null);
  const [verCodigo, setVerCodigo] = useState(false);
  const indice = PROJETOS.findIndex((x) => x.id === aberto);
  const p = PROJETOS[indice];
  const dados = p && t.projetos[p.id];
  const seguinte = PROJETOS[(indice + 1) % PROJETOS.length];

  function abrir(id: Id) {
    setAberto(id);
    setVerCodigo(false);
    if (!janela.current?.open) janela.current?.showModal();
  }
  const fechar = () => janela.current?.close();

  function avancar() {
    setAberto(seguinte.id);
    setVerCodigo(false);
    janela.current?.scrollTo({ top: 0 });
  }

  return (
    <section className="projetos" id="projetos">
      <header>
        <h2>{t.lista.titulo}</h2>
        <p>{t.lista.texto}</p>
      </header>
      {PROJETOS.map((x) => {
        const d = t.projetos[x.id];
        const acao = x.id === "jogo" ? r.jogar : r.testar;
        return (
          <article key={x.id} className={`projeto ${x.id}`}>
            <div className="quadro">
              {x.previa}
              <button type="button" aria-label={`${acao}: ${d.titulo}`} onClick={() => abrir(x.id)} />
            </div>
            <div className="projeto-texto">
              <div>
                <h3>{d.titulo}</h3>
                <p>{d.chamada}</p>
                <button type="button" className="botao" onClick={() => abrir(x.id)}>{acao}</button>
              </div>
              <dl>
                <div><dt>{t.lista.estado}</dt><dd>{d.estado}</dd></div>
                <div><dt>{r.antes}</dt><dd>{d.antes}</dd></div>
                <div><dt>{d.rotulo}</dt><dd>{d.agora}</dd></div>
                <div><dt>{t.lista.tecnologias}</dt><dd>{d.tecnologias}</dd></div>
              </dl>
            </div>
          </article>
        );
      })}

      <dialog ref={janela} className={`painel ${p?.id ?? ""}`} aria-label={dados?.titulo} onClose={() => setAberto(null)}>
        {p && dados && (
          <>
            <div className="painel-topo">
              <div className="faixa">
                <button type="button" className="botao" onClick={fechar}>{r.fechar}</button>
                <button type="button" className="botao" onClick={avancar}>{r.proximo}<span className="proximo-nome">: {t.projetos[seguinte.id].titulo}</span></button>
              </div>
            </div>
            <div className="faixa painel-corpo" key={p.id}>
              <div className="painel-cabeca">
                <div>
                  <h2>{dados.titulo}</h2>
                  <p>{dados.detalhe}</p>
                </div>
                {p.codigo && (
                  <div className="modo" role="group" aria-label={r.modo}>
                    <button type="button" aria-pressed={!verCodigo} onClick={() => setVerCodigo(false)}>{r.demo}</button>
                    <button type="button" aria-pressed={verCodigo} onClick={() => setVerCodigo(true)}>{r.codigo}</button>
                  </div>
                )}
              </div>
              <div hidden={verCodigo}><p.Demo /></div>
              {verCodigo && p.codigo && <Codigo texto={p.codigo} />}
              <p className="nota"><span>{dados.tecnologias}</span><span>{verCodigo ? r.trecho : dados.nota}</span></p>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
