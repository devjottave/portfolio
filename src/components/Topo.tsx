"use client";

import { useEffect, useState } from "react";

export function Topo() {
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const ver = () => setRolou(scrollY > 24);
    ver();
    addEventListener("scroll", ver, { passive: true });
    return () => removeEventListener("scroll", ver);
  }, []);

  return (
    <header className={rolou ? "topo solido" : "topo"}>
      <div className="faixa">
        <a href="#inicio" className="marca" aria-label="dev.jotta, início">dev<b>.jotta</b></a>
        <nav aria-label="Seções">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  );
}
