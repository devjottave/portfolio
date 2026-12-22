"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type Comando = { nome: string; dica: string; fazer: () => void };

const irPara = (id: string) => document.getElementById(id)?.scrollIntoView();
const abrirSite = (url: string) => { location.href = url; };

export function Comandos() {
  const janela = useRef<HTMLDialogElement>(null);
  const [busca, setBusca] = useState("");
  const [marcado, setMarcado] = useState(0);

  const projeto = (id: string) => () => {
    dispatchEvent(new CustomEvent("abrir-projeto", { detail: id }));
    irPara("projetos");
  };
  const lista: Comando[] = [
    { nome: "Monitor de viagens", dica: "Projeto", fazer: projeto("monitor") },
    { nome: "Gestão para restaurante", dica: "Projeto", fazer: projeto("gestao") },
    { nome: "Studio de conteúdo", dica: "Projeto", fazer: projeto("studio") },
    { nome: "Balloon Tanks", dica: "Projeto", fazer: projeto("jogo") },
    { nome: "Sobre mim", dica: "Seção", fazer: () => irPara("sobre") },
    { nome: "Contato", dica: "Seção", fazer: () => irPara("contato") },
    { nome: "GitHub", dica: "Link", fazer: () => abrirSite("https://github.com/devjottave") },
    { nome: "LinkedIn", dica: "Link", fazer: () => abrirSite("https://www.linkedin.com/in/devjotta") },
  ].filter((c) => `${c.nome} ${c.dica}`.toLowerCase().includes(busca.trim().toLowerCase()));

  function abrir() {
    setBusca("");
    setMarcado(0);
    if (!janela.current?.open) janela.current?.showModal();
  }

  useEffect(() => {
    const atalho = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        abrir();
      }
    };
    addEventListener("keydown", atalho);
    return () => removeEventListener("keydown", atalho);
  }, []);

  function executar(c?: Comando) {
    if (!c) return;
    janela.current?.close();
    c.fazer();
  }

  function teclas(e: KeyboardEvent) {
    const passo = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (passo && lista.length) {
      e.preventDefault();
      setMarcado((m) => (m + passo + lista.length) % lista.length);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      executar(lista[marcado]);
    }
  }

  return (
    <>
      <button type="button" className="atalho" onClick={abrir}>Buscar <kbd>Ctrl K</kbd></button>
      <dialog ref={janela} className="comandos" aria-label="Buscar no site" onClick={(e) => e.target === janela.current && janela.current?.close()}>
        <div onKeyDown={teclas}>
          <input id="busca" autoFocus autoComplete="off" placeholder="Ir para…" aria-label="Ir para" value={busca} onChange={(e) => { setBusca(e.target.value); setMarcado(0); }} />
          <ul>
            {lista.map((c, i) => (
              <li key={c.nome}>
                <button type="button" tabIndex={-1} className={i === marcado ? "marcado" : undefined} onPointerMove={() => setMarcado(i)} onClick={() => executar(c)}>
                  {c.nome}<span>{c.dica}</span>
                </button>
              </li>
            ))}
            {!lista.length && <li className="vazio">Nada com esse nome. Tente “projeto”.</li>}
          </ul>
        </div>
      </dialog>
    </>
  );
}
