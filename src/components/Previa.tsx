"use client";

import { useEffect, useRef, type ReactNode } from "react";

const GRANDE = 1160;
const PEQUENA = 400;

export function Previa({ children }: { children: ReactNode }) {
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const e = area.current;
    if (!e) return;
    const o = new ResizeObserver(() => {
      const base = innerWidth <= 760 ? PEQUENA : GRANDE;
      e.style.setProperty("--base", `${base}px`);
      e.style.setProperty("--escala", String(e.clientWidth / base));
    });
    o.observe(e);
    return () => o.disconnect();
  }, []);

  return (
    <div className="previa" ref={area} inert>
      <div className="previa-tela">{children}</div>
    </div>
  );
}
