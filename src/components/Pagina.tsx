"use client";

import { useState } from "react";
import { Letreiro } from "./Letreiro";
import { usePreferencias } from "./Preferencias";
import { Projetos } from "./Projetos";
import { Topo } from "./Topo";

const EMAIL = "joao_vp_rodrigues@outlook.com";

function Redes() {
  return (
    <>
      <a className="botao" href="https://github.com/devjottave" rel="me noreferrer">GitHub</a>
      <a className="botao" href="https://www.linkedin.com/in/devjotta" rel="me noreferrer">LinkedIn</a>
    </>
  );
}

export function Pagina() {
  const { t } = usePreferencias();
  const { abertura: a, sobre: s, contato: c } = t;
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <>
      <a className="pular" href="#projetos">{t.menu.pular}</a>
      <Topo />
      <main className="faixa">
        <section className="abertura" id="inicio">
          <Letreiro />
          <div className="apresentacao">
            <div>
              <h1>{a.titulo}</h1>
              <p className="disponivel"><i />{a.disponivel}</p>
            </div>
            <div>
              <p className="resumo">{a.texto}</p>
              <div className="botoes">
                <a className="botao cheio" href="#projetos">{t.menu.projetos}</a>
                <Redes />
              </div>
            </div>
          </div>
        </section>

        <Projetos />

        <section className="secao" id="experiencia">
          <h2>{s.caminho}</h2>
          <ol className="linhas">
            {s.passos.map(([ano, titulo, texto]) => <li key={ano}><span>{ano}</span><b>{titulo}</b><p>{texto}</p></li>)}
          </ol>
        </section>

        <section className="secao">
          <h2>{s.formacao}</h2>
          <ol className="linhas"><li><span>{s.curso[0]}</span><b>{s.curso[1]}</b><p>{s.curso[2]}</p></li></ol>
        </section>

        <section className="secao">
          <h2>{s.uso}</h2>
          <dl className="linhas duas">
            {s.grupos.map(([nome, itens]) => <div key={nome}><dt>{nome}</dt><dd>{itens}</dd></div>)}
          </dl>
        </section>

        <section className="secao" id="contato">
          <h2>{t.menu.contato}</h2>
          <div className="contato">
            <p>{c.texto}</p>
            <a className="endereco" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="botoes">
              <button type="button" className="botao cheio" onClick={copiar}><span aria-live="polite">{copiado ? c.copiado : c.copiar}</span></button>
              <Redes />
            </div>
          </div>
        </section>
      </main>
      <footer className="faixa rodape"><p>João Victor Peters Rodrigues</p><p>Mafra, Santa Catarina</p></footer>
    </>
  );
}
