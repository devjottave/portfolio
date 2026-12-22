"use client";

import { useEffect, useRef, useState } from "react";
import { usePreferencias } from "./Preferencias";
import type { Mundo } from "./mundo";

export function Palco() {
  const { t, idioma, tema } = usePreferencias();
  const area = useRef<HTMLDivElement>(null);
  const mundo = useRef<Mundo | null>(null);
  const atual = useRef({ t, tema, idioma });
  const [estado, setEstado] = useState<"" | "pronto" | "erro">("");
  atual.current = { t, tema, idioma };

  useEffect(() => {
    let vivo = true;
    (async () => {
      const { criarMundo } = await import("./mundo");
      await Promise.all(["300", "500", "600", "700"].map((p) => document.fonts.load(`${p} 40px Poppins`)));
      if (!vivo || !area.current) return;
      const m = await criarMundo(area.current, () => vivo);
      if (!vivo) return m.encerrar();
      mundo.current = m;
      const a = atual.current;
      m.vestir(a.tema, a.t, a.idioma, true);
      setEstado("pronto");
    })().catch(() => vivo && setEstado("erro"));
    return () => {
      vivo = false;
      mundo.current?.encerrar();
      mundo.current = null;
    };
  }, []);

  useEffect(() => { mundo.current?.vestir(tema, t, idioma, false); }, [tema, t, idioma]);

  return (
    <div className={`palco ${estado}`} ref={area} aria-hidden="true">
      {estado === "erro" && <p className="reserva">dev<b>.jotta</b></p>}
    </div>
  );
}
