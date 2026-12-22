"use client";

import { useEffect, useRef } from "react";
import { usePreferencias } from "./Preferencias";

export function Letreiro() {
  const tela = useRef<HTMLCanvasElement>(null);

  const { tema } = usePreferencias();

  useEffect(() => {
    const canvas = tela.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx) return;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let pontos: { x: number; y: number; ox: number; oy: number; vx: number; vy: number }[] = [];
    let quadro = 0;
    let visivel = false;
    let dpr = 1;
    let lado = 3;
    const cor = tema === "claro" ? "#17181a" : "#ededee";

    function montar() {
      dpr = Math.min(devicePixelRatio, 2);
      const l = canvas!.clientWidth;
      const h = canvas!.clientHeight;
      canvas!.width = l * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, l, h);
      ctx!.globalAlpha = 1;
      ctx!.fillStyle = "#fff";
      ctx!.textBaseline = "alphabetic";
      const corpo = l / 4.75;
      ctx!.font = `300 ${corpo}px Poppins`;
      const leve = ctx!.measureText("dev").width;
      ctx!.fillText("dev", 0, h * 0.74);
      ctx!.font = `700 ${corpo}px Poppins`;
      ctx!.fillText(".jotta", leve, h * 0.74);
      const passo = Math.max(3.4, l / 210);
      lado = passo * 0.62;
      const dados = ctx!.getImageData(0, 0, canvas!.width, canvas!.height);
      pontos = [];
      for (let y = passo / 2; y < h; y += passo)
        for (let x = passo / 2; x < l; x += passo)
          if (dados.data[(Math.floor(y * dpr) * dados.width + Math.floor(x * dpr)) * 4 + 3] > 110)
            pontos.push({ x, y: parado ? y : y + 60 + Math.random() * 120, ox: x, oy: y, vx: 0, vy: 0 });
      if (parado) desenhar();
    }

    function desenhar() {
      ctx!.clearRect(0, 0, canvas!.clientWidth, canvas!.clientHeight);
      for (const p of pontos) {
        if (!parado) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          const forca = Math.max(0, 1 - d / 90) * 3.2;
          p.vx = (p.vx + (p.ox - p.x) * 0.045 + (dx / d) * forca) * 0.84;
          p.vy = (p.vy + (p.oy - p.y) * 0.045 + (dy / d) * forca) * 0.84;
          p.x += p.vx;
          p.y += p.vy;
        }
        const longe = Math.min(1, Math.hypot(p.x - p.ox, p.y - p.oy) / 26);
        ctx!.globalAlpha = 1 - longe * 0.55;
        ctx!.fillStyle = cor;
        ctx!.fillRect(p.x - lado / 2, p.y - lado / 2, lado, lado);
      }
    }

    function ciclo() {
      if (visivel) desenhar();
      quadro = requestAnimationFrame(ciclo);
    }
    const mover = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const vista = new IntersectionObserver(([i]) => { visivel = i.isIntersecting; });
    const tamanho = new ResizeObserver(montar);
    vista.observe(canvas);
    Promise.all([document.fonts.load("300 40px Poppins"), document.fonts.load("700 40px Poppins")]).then(() => tamanho.observe(canvas));
    addEventListener("pointermove", mover, { passive: true });
    if (!parado) quadro = requestAnimationFrame(ciclo);
    return () => {
      cancelAnimationFrame(quadro);
      vista.disconnect();
      tamanho.disconnect();
      removeEventListener("pointermove", mover);
    };
  }, [tema]);

  return <canvas ref={tela} className="letreiro" role="img" aria-label="dev.jotta" />;
}
