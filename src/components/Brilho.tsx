"use client";

import { useEffect } from "react";

export function Brilho() {
  useEffect(() => {
    const mover = (e: PointerEvent) => {
      const alvo = (e.target as Element | null)?.closest?.<HTMLElement>(".janela");
      if (!alvo) return;
      const r = alvo.getBoundingClientRect();
      alvo.style.setProperty("--mx", `${e.clientX - r.left}px`);
      alvo.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    addEventListener("pointermove", mover, { passive: true });
    return () => removeEventListener("pointermove", mover);
  }, []);
  return null;
}
