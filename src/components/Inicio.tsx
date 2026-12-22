"use client";

import { useState } from "react";
import { Abertura } from "./Abertura";
import { Projetos } from "./Projetos";

export function Inicio() {
  const [projeto, setProjeto] = useState("monitor");

  function abrir(id: string) {
    setProjeto(id);
    document.getElementById("projetos")?.scrollIntoView();
  }

  return (
    <>
      <Abertura abrir={abrir} />
      <Projetos atual={projeto} mudar={setProjeto} />
    </>
  );
}
