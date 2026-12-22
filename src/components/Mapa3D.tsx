"use client";

import { useEffect, useRef, type RefObject } from "react";
import { CONTORNO_SC, MAPA, type Cidade } from "@/data/mapa";
import { pontoNaCurva } from "@/data/rotas";

type Ponto = { x: number; y: number; dx: number; dy: number; dh: number; atraso: number; altura: number };

const PASSO = 14;
const FOCO = 1500;
const limitar = (v: number) => Math.min(1, Math.max(0, v));
const suave = (v: number) => 1 - (1 - v) ** 3;

export function Mapa3D({ a, b, alerta, palco }: { a: Cidade; b: Cidade; alerta: boolean; palco: RefObject<HTMLDivElement | null> }) {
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
    const pontos: Ponto[] = [];
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let y = PASSO / 2; y < MAPA.altura; y += PASSO)
      for (let x = PASSO / 2; x < MAPA.largura; x += PASSO)
        if (ctx.isPointInPath(forma, x, y))
          pontos.push({
            x, y, altura: 0,
            dx: (Math.random() - 0.5) * 900, dy: (Math.random() - 0.5) * 700, dh: Math.random() * 700,
            atraso: Math.hypot(x - 650, y - 40) * 0.9,
          });

    const nascimento = performance.now();
    const mouse = { x: -9999, y: -9999, giro: 0, alvo: 0 };
    let dpr = 1;
    let largura = 0;
    let alturaTela = 0;
    let centroX = 0;
    let centroY = 0;
    let escala = 1;
    let quadro = 0;
    let visivel = true;

    function medir() {
      const area = canvas!.getBoundingClientRect();
      const lugar = palco.current!.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio, 2);
      largura = area.width;
      alturaTela = area.height;
      canvas!.width = largura * dpr;
      canvas!.height = alturaTela * dpr;
      centroX = lugar.left - area.left + lugar.width / 2;
      centroY = lugar.top - area.top + lugar.height / 2;
      escala = lugar.width / 1000;
    }

    function desenhar(agora: number) {
      const { a, b, alerta, inicio } = rota.current;
      const rolagem = limitar(scrollY / alturaTela);
      mouse.giro += (mouse.alvo - mouse.giro) * 0.05;
      const giro = -0.12 + mouse.giro + rolagem * 0.25;
      const inclina = 0.82 + rolagem * 0.35;
      const cosG = Math.cos(giro);
      const senG = Math.sin(giro);
      const cosI = Math.cos(inclina);
      const senI = Math.sin(inclina);

      const projetar = (x: number, y: number, h: number) => {
        const px = x - 500;
        const py = y - 340;
        const x1 = px * cosG - py * senG;
        const y1 = px * senG + py * cosG;
        const f = FOCO / (FOCO - (y1 * senI + h * cosI));
        return { x: centroX + x1 * f * escala, y: centroY + (y1 * cosI - h * senI) * f * escala, f };
      };

      const t = parado ? 1 : limitar((agora - Math.max(inicio, nascimento + 900)) / 1200);
      const avanco = suave(t);
      const cor = alerta ? "255,198,92" : "110,160,255";
      const arco = 60 + Math.hypot(a.x - b.x, a.y - b.y) * 0.22;
      const noArco = (v: number) => {
        const p = pontoNaCurva(a, b, v);
        return projetar(p.x, p.y, Math.sin(Math.PI * v) * arco);
      };
      const trilha = Array.from({ length: 25 }, (_, i) => pontoNaCurva(a, b, (i / 24) * avanco));

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, largura, alturaTela);

      for (const p of pontos) {
        const k = parado ? 1 : suave(limitar((agora - nascimento - p.atraso) / 1100));
        if (!k) continue;
        let perto = Infinity;
        for (const q of trilha) perto = Math.min(perto, (p.x - q.x) ** 2 + (p.y - q.y) ** 2);
        const luz = t > 0 ? Math.max(0, 1 - Math.sqrt(perto) / 78) : 0;
        const base = projetar(p.x + p.dx * (1 - k), p.y + p.dy * (1 - k), p.dh * (1 - k));
        const toque = Math.max(0, 1 - Math.hypot(base.x - mouse.x, base.y - mouse.y) / 105);
        const onda = parado ? 0 : Math.max(0, Math.sin(p.x * 0.011 + p.y * 0.013 - agora * 0.0013)) ** 3;
        const alvo = luz * 26 + toque * 62 + onda * 9;
        p.altura += (alvo - p.altura) * 0.14;
        const tamanho = Math.max(1.3, 2.7 * base.f * Math.sqrt(escala));
        const brilho = Math.min(1, k * (0.3 + luz * 0.6 + toque * 0.6 + onda * 0.22));
        ctx!.fillStyle = luz > 0.03 ? `rgba(${cor},${brilho})` : `rgba(158,178,232,${brilho})`;
        if (p.altura > 1.5) {
          const topo = projetar(p.x, p.y, p.altura);
          ctx!.fillRect(topo.x - tamanho / 2, topo.y, tamanho, Math.max(tamanho, base.y - topo.y));
        } else ctx!.fillRect(base.x - tamanho / 2, base.y - tamanho / 2, tamanho, tamanho);
      }

      if (t > 0 && a !== b) {
        ctx!.lineCap = "round";
        for (const [grossura, alfa] of [[9, 0.16], [2.4, 1]]) {
          ctx!.lineWidth = grossura;
          ctx!.strokeStyle = `rgba(${cor},${alfa})`;
          ctx!.beginPath();
          for (let i = 0; i <= 48; i++) {
            const p = noArco((i / 48) * avanco);
            if (i) ctx!.lineTo(p.x, p.y);
            else ctx!.moveTo(p.x, p.y);
          }
          ctx!.stroke();
        }
        if (!parado && t === 1)
          for (let i = 0; i < 14; i++) {
            const p = noArco(Math.max(0, (((agora - inicio) % 2600) / 2600) - i * 0.01));
            ctx!.fillStyle = `rgba(255,255,255,${0.95 - i * 0.066})`;
            ctx!.beginPath();
            ctx!.arc(p.x, p.y, Math.max(0.5, 4.2 - i * 0.24), 0, 7);
            ctx!.fill();
          }
      }

      ctx!.font = `500 ${largura < 700 ? 13 : 15}px Poppins, sans-serif`;
      ctx!.textAlign = "center";
      [a, b].forEach((c, i) => {
        if (i ? t < 0.92 : t === 0 && !parado) return;
        const p = projetar(c.x, c.y, 0);
        const pulso = parado ? 0 : (agora / 1800 + i / 2) % 1;
        ctx!.strokeStyle = `rgba(${cor},${0.8 * (1 - pulso)})`;
        ctx!.lineWidth = 1.5;
        ctx!.beginPath();
        ctx!.ellipse(p.x, p.y, 5 + pulso * 24, (5 + pulso * 24) * cosI, 0, 0, 7);
        ctx!.stroke();
        ctx!.fillStyle = "#fff";
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 4.5, 0, 7);
        ctx!.fill();
        const metade = ctx!.measureText(c.nome).width / 2 + 10;
        const x = Math.min(largura - metade, Math.max(metade, p.x));
        ctx!.strokeStyle = "#090d1a";
        ctx!.lineWidth = 5;
        ctx!.lineJoin = "round";
        ctx!.strokeText(c.nome, x, p.y + 26);
        ctx!.fillText(c.nome, x, p.y + 26);
      });
    }

    function ciclo(agora: number) {
      if (visivel) desenhar(agora);
      quadro = requestAnimationFrame(ciclo);
    }

    function mover(e: PointerEvent) {
      const r = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (e.pointerType === "mouse") mouse.alvo = (e.clientX / innerWidth - 0.5) * 0.3;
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
  }, [palco]);

  return <canvas ref={tela} className="mapa-3d" role="img" aria-label={`Mapa de Santa Catarina em três dimensões com a rota de ${a.nome} até ${b.nome}`} />;
}
