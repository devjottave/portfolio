"use client";

import { useRef, useState, type ComponentType, type MouseEvent } from "react";
import { CODIGO_GESTAO, CODIGO_MONITOR, CODIGO_STUDIO } from "@/data/codigos";
import { Codigo } from "./Codigo";
import { Gestao } from "./Gestao";
import { Monitor } from "./Monitor";
import { usePreferencias } from "./Preferencias";
import { Studio } from "./Studio";
import { Tanktoons } from "./Tanktoons";

type Id = "monitor" | "gestao" | "studio" | "jogo";
type Projeto = { id: Id; codigo?: string; Demo: ComponentType };

const PROJETOS: Projeto[] = [
  { id: "monitor", codigo: CODIGO_MONITOR, Demo: Monitor },
  { id: "gestao", codigo: CODIGO_GESTAO, Demo: Gestao },
  { id: "studio", codigo: CODIGO_STUDIO, Demo: Studio },
  { id: "jogo", Demo: Tanktoons },
];

const SEM_MOVIMENTO = "(prefers-reduced-motion: reduce)";

export function Projetos() {
  const { t } = usePreferencias();
  const r = t.rotulos;
  const janela = useRef<HTMLDialogElement>(null);
  const origem = useRef("50% 50%");
  const [aberto, setAberto] = useState<string | null>(null);
  const [verCodigo, setVerCodigo] = useState(false);
  const indice = PROJETOS.findIndex((x) => x.id === aberto);
  const p = PROJETOS[indice];
  const dados = p && t.projetos[p.id];
  const seguinte = PROJETOS[(indice + 1) % PROJETOS.length];

  function abrir(id: string, e?: MouseEvent) {
    setAberto(id);
    setVerCodigo(false);
    const d = janela.current;
    if (!d || d.open) return;
    origem.current = e?.clientX ? `${e.clientX}px ${e.clientY}px` : "50% 50%";
    d.showModal();
    if (!matchMedia(SEM_MOVIMENTO).matches)
      d.animate([{ clipPath: `circle(0 at ${origem.current})` }, { clipPath: `circle(150vmax at ${origem.current})` }], { duration: 750, easing: "cubic-bezier(.5,0,.2,1)" });
  }

  function fechar() {
    const d = janela.current;
    if (!d?.open) return;
    if (matchMedia(SEM_MOVIMENTO).matches) return d.close();
    d.animate([{ clipPath: `circle(120vmax at ${origem.current})` }, { clipPath: `circle(0 at ${origem.current})` }], { duration: 480, easing: "cubic-bezier(.5,0,.2,1)" }).onfinish = () => d.close();
  }

  function avancar() {
    setAberto(seguinte.id);
    setVerCodigo(false);
    janela.current?.scrollTo({ top: 0 });
  }

  return (
    <div id="projetos">
      {PROJETOS.map((x) => {
        const d = t.projetos[x.id];
        return (
          <section key={x.id} className={`cena projeto ${x.id}`} data-cena={x.id}>
            <div className="fixo">
              <div className="faixa">
                <div className="texto">
                  <p className="estado">{d.estado}</p>
                  <h2>{d.titulo}</h2>
                  <p className="chamada">{d.chamada}</p>
                  <dl>
                    <div><dt>{r.antes}</dt><dd>{d.antes}</dd></div>
                    <div><dt>{d.rotulo}</dt><dd>{d.agora}</dd></div>
                  </dl>
                  <button type="button" className="botao cor" onClick={(e) => abrir(x.id, e)}>{x.id === "jogo" ? r.jogar : r.testar}</button>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <dialog ref={janela} className={`painel ${p?.id ?? ""}`} aria-label={dados?.titulo} onCancel={(e) => { e.preventDefault(); fechar(); }} onClose={() => setAberto(null)}>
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
    </div>
  );
}
