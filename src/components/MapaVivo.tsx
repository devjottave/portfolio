"use client";

import { useEffect, useRef } from "react";
import { CONTORNO_SC, MAPA, type Cidade } from "@/data/mapa";
import { pontoNaCurva } from "@/data/rotas";

const PASSO = 15;

export function MapaVivo({ a, b, alerta }: { a: Cidade; b: Cidade; alerta: boolean }) {
  const tela = useRef<HTMLCanvasElement>(null);
  const rota = useRef({ a, b, alerta, inicio: 0 });

  useEffect(() => {
    rota.current = { a, b, alerta, inicio: performance.now() };
  }, [a, b, alerta]);

  useEffect(() => {
    const canvas = tela.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const forma = new Path2D(CONTORNO_SC);
    const pontos: { x: number; y: number }[] = [];
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let y = PASSO / 2; y < MAPA.altura; y += PASSO)
      for (let x = PASSO / 2; x < MAPA.largura; x += PASSO)
        if (ctx.isPointInPath(forma, x, y)) pontos.push({ x, y });

    const mouse = { x: -999, y: -999 };
    let quadro = 0;
    let visivel = true;
    let escala = 1;

    function medir() {
      const dpr = Math.min(devicePixelRatio, 2);
      const largura = canvas!.clientWidth;
      canvas!.width = largura * dpr;
      canvas!.height = (largura * MAPA.altura * dpr) / MAPA.largura;
      escala = (largura * dpr) / MAPA.largura;
    }

    function desenhar(agora: number) {
      const { a, b, alerta, inicio } = rota.current;
      const t = parado ? 1 : Math.min(1, (agora - inicio) / 1100);
      const avanco = 1 - (1 - t) ** 3;
      const cor = alerta ? "255, 198, 92" : "110, 160, 255";
      const trilha = Array.from({ length: 41 }, (_, i) => pontoNaCurva(a, b, (i / 40) * avanco));
      ctx!.setTransform(escala, 0, 0, escala, 0, 0);
      ctx!.clearRect(0, 0, MAPA.largura, MAPA.altura);

      for (const p of pontos) {
        let perto = Infinity;
        for (let i = 0; i < trilha.length; i += 2) perto = Math.min(perto, Math.hypot(p.x - trilha[i].x, p.y - trilha[i].y));
        const luz = Math.max(0, 1 - perto / 85);
        const toque = Math.max(0, 1 - Math.hypot(p.x - mouse.x, p.y - mouse.y) / 120);
        const onda = parado ? 0 : Math.max(0, Math.sin(p.x * 0.012 + p.y * 0.009 - agora * 0.0011)) * 0.14;
        ctx!.fillStyle = luz > 0.02 ? `rgba(${cor}, ${0.26 + luz * 0.6})` : `rgba(150, 170, 220, ${0.24 + onda + toque * 0.6})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 2.5 + luz * 1.7 + toque * 2.2, 0, 7);
        ctx!.fill();
      }

      ctx!.lineCap = "round";
      ctx!.lineWidth = 4;
      ctx!.strokeStyle = `rgb(${cor})`;
      ctx!.beginPath();
      trilha.forEach((p, i) => (i ? ctx!.lineTo(p.x, p.y) : ctx!.moveTo(p.x, p.y)));
      ctx!.stroke();

      if (!parado && t === 1) {
        const f = ((agora - inicio) % 2400) / 2400;
        for (let i = 0; i < 10; i++) {
          const p = pontoNaCurva(a, b, Math.max(0, f - i * 0.012));
          ctx!.fillStyle = `rgba(255, 255, 255, ${0.9 - i * 0.09})`;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, 7 - i * 0.5, 0, 7);
          ctx!.fill();
        }
      }

      ctx!.font = `500 ${Math.max(21, 13 / (escala / Math.min(devicePixelRatio, 2)))}px Poppins`;
      [a, b].forEach((c, i) => {
        if (i && t < 0.9) return;
        const raio = parado ? 0 : ((agora / 1800 + i / 2) % 1);
        ctx!.fillStyle = `rgba(${cor}, ${0.35 * (1 - raio)})`;
        ctx!.beginPath();
        ctx!.arc(c.x, c.y, 9 + raio * 26, 0, 7);
        ctx!.fill();
        ctx!.fillStyle = "#fff";
        ctx!.beginPath();
        ctx!.arc(c.x, c.y, 8, 0, 7);
        ctx!.fill();
        ctx!.textAlign = c.x > 780 ? "right" : "left";
        const abaixo = c.y >= Math.max(a.y, b.y) && a !== b;
        ctx!.lineWidth = 7;
        ctx!.strokeStyle = "#0b1020";
        ctx!.strokeText(c.nome, c.x + (c.x > 780 ? -4 : 14), abaixo ? c.y + 40 : c.y - 18);
        ctx!.fillText(c.nome, c.x + (c.x > 780 ? -4 : 14), abaixo ? c.y + 40 : c.y - 18);
      });
    }

    function ciclo(agora: number) {
      if (visivel) desenhar(agora);
      quadro = requestAnimationFrame(ciclo);
    }

    function mover(e: PointerEvent) {
      const r = canvas!.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * MAPA.largura;
      mouse.y = ((e.clientY - r.top) / r.height) * MAPA.altura;
    }

    const tamanho = new ResizeObserver(medir);
    const vista = new IntersectionObserver(([i]) => { visivel = i.isIntersecting; });
    tamanho.observe(canvas);
    vista.observe(canvas);
    addEventListener("pointermove", mover, { passive: true });
    medir();
    quadro = requestAnimationFrame(ciclo);
    return () => {
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      vista.disconnect();
      removeEventListener("pointermove", mover);
    };
  }, []);

  return <canvas ref={tela} className="mapa-vivo" role="img" aria-label={`Mapa de Santa Catarina com a rota de ${a.nome} até ${b.nome}`} />;
}
