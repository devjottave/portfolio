"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { CODIGO_IDIOMA, TEXTOS, type Idioma, type Textos } from "@/data/textos";

export type Tema = "escuro" | "claro";
type Valor = { idioma: Idioma; tema: Tema; t: Textos; mudarIdioma: (i: Idioma) => void; mudarTema: (t: Tema) => void };

const Contexto = createContext<Valor | null>(null);

function ler(chave: string) {
  try { return localStorage.getItem(chave); } catch { return null; }
}
function guardar(chave: string, valor: string) {
  try { localStorage.setItem(chave, valor); } catch { return; }
}

export function Preferencias({ children }: { children: ReactNode }) {
  const [idioma, setIdioma] = useState<Idioma>("pt");
  const [tema, setTema] = useState<Tema>("escuro");

  useEffect(() => {
    const i = ler("idioma");
    if (i === "en" || i === "es") setIdioma(i);
    if (ler("tema") === "claro") setTema("claro");
  }, []);
  useEffect(() => { document.documentElement.lang = CODIGO_IDIOMA[idioma]; }, [idioma]);

  function mudarTema(novo: Tema) {
    const aplicar = () => { document.documentElement.dataset.tema = novo; };
    if (document.startViewTransition) document.startViewTransition(aplicar);
    else aplicar();
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", novo === "claro" ? "#fafafa" : "#101113");
    guardar("tema", novo);
    setTema(novo);
  }
  function mudarIdioma(novo: Idioma) {
    guardar("idioma", novo);
    setIdioma(novo);
  }

  return <Contexto.Provider value={{ idioma, tema, t: TEXTOS[idioma], mudarIdioma, mudarTema }}>{children}</Contexto.Provider>;
}

export function usePreferencias() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("Preferencias ausente");
  return valor;
}
