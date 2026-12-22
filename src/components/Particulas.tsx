"use client";

import { useEffect, useRef } from "react";
import { criarFormas, type Forma } from "./formas";

type Particula = { x: number; y: number; vx: number; vy: number; mola: number; fase: number };

export function Particulas({ cena }: { cena: number }) {
  const tela = useRef<HTMLCanvasElement>(null);
  const atual = useRef(cena);

  useEffect(() => {
    atual.current = cena;
  }, [cena]);

  useEffect(() => {
    const canvas = tela.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = innerWidth < 760 ? 1900 : 3600;
    const mouse = { x: -9999, y: -9999, forca: 0 };
    let formas: Forma[] = [];
    let particulas: Particula[] = [];
    let largura = 0;
    let altura = 0;
    let quadro = 0;
    let visivel = true;
    let vivo = true;

    function medir() {
      const dpr = Math.min(devicePixelRatio, 2);
      largura = canvas!.clientWidth;
      altura = canvas!.clientHeight;
      canvas!.width = largura * dpr;
      canvas!.height = altura * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function lugar(i: number) {
      const forma = formas[i];
      const celular = largura < 900;
      const [cx, cy, l, a] = i === 0
        ? [0.5, celular ? 0.36 : 0.35, celular ? 0.94 : 0.82, 0.5]
        : celular ? [0.5, 0.235, 0.76, 0.32] : [0.715, 0.48, 0.42, 0.66];
      const escala = Math.min((largura * l) / forma.largura, (altura * a) / forma.altura, i === 0 ? 0.92 : 9);
      const w = forma.largura * escala;
      const h = forma.altura * escala;
      return { x: largura * cx - w / 2, y: altura * cy - h / 2, w, h };
    }

    function desenhar(agora: number) {
      const i = Math.min(atual.current, formas.length - 1);
      const { alvos } = formas[i];
      const caixa = lugar(i);
      const densidade = Math.sqrt((caixa.w * caixa.h) / total);
      const lado = Math.max(1.5, Math.min(i === 0 ? 4.2 : 4.6, densidade * (i === 0 ? 0.36 : 0.52)));
      const alcance = largura < 900 ? 70 : 120;
      ctx!.clearRect(0, 0, largura, altura);
      mouse.forca *= 0.93;
      for (let n = 0; n < total; n++) {
        const p = particulas[n];
        const alvo = alvos[n];
        const tx = caixa.x + alvo.x * caixa.w;
        const ty = caixa.y + alvo.y * caixa.h;
        if (parado) {
          p.x = tx;
          p.y = ty;
        } else {
          const vento = agora * 0.0011 + p.fase;
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          const empurra = Math.max(0, 1 - d / (alcance + mouse.forca * 260)) * (3.4 + mouse.forca * 26);
          p.vx = (p.vx + (tx + Math.sin(vento) * 1.3 - p.x) * p.mola + (dx / d) * empurra) * 0.83;
          p.vy = (p.vy + (ty + Math.cos(vento * 1.2) * 1.3 - p.y) * p.mola + (dy / d) * empurra) * 0.83;
          p.x += p.vx;
          p.y += p.vy;
        }
        const s = lado * alvo.peso;
        ctx!.fillStyle = alvo.cor;
        ctx!.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }
    }

    function ciclo(agora: number) {
      if (visivel) desenhar(agora);
      quadro = requestAnimationFrame(ciclo);
    }
    function mover(e: PointerEvent) {
      const r = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }
    const estourar = (e: PointerEvent) => {
      if ((e.target as Element).closest("a, button, dialog")) return;
      mover(e);
      mouse.forca = 1;
    };
    const sair = () => { mouse.x = -9999; };
    const soltar = (e: PointerEvent) => { if (e.pointerType !== "mouse") sair(); };

    const tamanho = new ResizeObserver(medir);
    const vista = new IntersectionObserver(([i]) => { visivel = i.isIntersecting; });
    criarFormas(total).then((prontas) => {
      if (!vivo) return;
      formas = prontas;
      medir();
      particulas = Array.from({ length: total }, () => ({
        x: Math.random() * largura, y: Math.random() * altura, vx: 0, vy: 0, mola: 0.022 + Math.random() * 0.045, fase: Math.random() * 7,
      }));
      tamanho.observe(canvas);
      vista.observe(canvas);
      addEventListener("pointermove", mover, { passive: true });
      addEventListener("pointerdown", estourar, { passive: true });
      addEventListener("pointerup", soltar);
      addEventListener("pointercancel", soltar);
      document.documentElement.addEventListener("pointerleave", sair);
      quadro = requestAnimationFrame(ciclo);
    });
    return () => {
      vivo = false;
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      vista.disconnect();
      removeEventListener("pointermove", mover);
      removeEventListener("pointerdown", estourar);
      removeEventListener("pointerup", soltar);
      removeEventListener("pointercancel", soltar);
      document.documentElement.removeEventListener("pointerleave", sair);
    };
  }, []);

  return <canvas ref={tela} className="particulas" aria-hidden="true" />;
}
