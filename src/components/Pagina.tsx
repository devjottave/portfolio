"use client";

import { Palco } from "./Palco";
import { usePreferencias } from "./Preferencias";
import { Projetos } from "./Projetos";
import { Topo } from "./Topo";

export function Pagina() {
  const { t } = usePreferencias();
  const { abertura: a, sobre: s, contato: c } = t;
  return (
    <>
      <a className="pular" href="#projetos">{t.menu.pular}</a>
      <Palco />
      <Topo />
      <main>
        <section className="cena abertura" id="inicio" data-cena="abertura">
          <div className="faixa">
            <div className="abertura-texto">
              <h1>{a.titulo}</h1>
              <p>{a.texto}</p>
              <div className="botoes">
                <a className="botao cheio" href="#projetos">{a.ver}</a>
                <a className="botao" href="#contato">{a.falar}</a>
              </div>
            </div>
            <p className="dica"><span className="so-mouse">{a.mouse}</span><span className="so-toque">{a.toque}</span></p>
          </div>
        </section>
        <Projetos />
        <section className="sobre" id="sobre" data-cena="sobre">
          <div className="faixa">
            <header>
              <h2>{s.titulo}</h2>
              <p>{s.texto}</p>
            </header>
            <div className="sobre-grade">
              <div>
                <h3>{s.caminho}</h3>
                <ol>{s.passos.map(([ano, titulo, texto]) => <li key={ano}><span>{ano}</span><div><b>{titulo}</b><p>{texto}</p></div></li>)}</ol>
              </div>
              <div>
                <h3>{s.uso}</h3>
                <dl>{s.grupos.map(([nome, itens]) => <div key={nome}><dt>{nome}</dt><dd>{itens}</dd></div>)}</dl>
              </div>
            </div>
          </div>
        </section>
        <section className="cena contato" id="contato" data-cena="contato">
          <div className="faixa">
            <div className="abertura-texto">
              <h2>{c.titulo}</h2>
              <p>{c.texto}</p>
              <div className="botoes">
                <a className="botao cheio" href="mailto:joao_vp_rodrigues@outlook.com">{c.email}</a>
                <a className="botao" href="https://www.linkedin.com/in/devjotta" rel="me noreferrer">LinkedIn</a>
                <a className="botao" href="https://github.com/devjottave" rel="me noreferrer">GitHub</a>
              </div>
              <p className="endereco">joao_vp_rodrigues@outlook.com</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
