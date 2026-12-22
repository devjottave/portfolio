import { CIDADES, type Cidade } from "./mapa";

export const cidade = (nome: string): Cidade => CIDADES.find((c) => c.nome === nome) ?? CIDADES[0];

/** Distância em linha reta (haversine) mais 30%, uma aproximação do caminho por estrada. */
export function distanciaKm(a: Cidade, b: Cidade): number {
  const rad = (g: number) => (g * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) * 1.3);
}

/** Ponto de controle que curva a rota para um dos lados. */
function controle(a: Cidade, b: Cidade) {
  return { x: (a.x + b.x) / 2 - (b.y - a.y) * 0.18, y: (a.y + b.y) / 2 + (b.x - a.x) * 0.18 };
}

export function curva(a: Cidade, b: Cidade): string {
  const c = controle(a, b);
  return `M${a.x} ${a.y}Q${c.x.toFixed(1)} ${c.y.toFixed(1)} ${b.x} ${b.y}`;
}

export function pontoNaCurva(a: Cidade, b: Cidade, t: number) {
  const c = controle(a, b);
  const p = (de: number, meio: number, ate: number) =>
    (1 - t) ** 2 * de + 2 * (1 - t) * t * meio + t ** 2 * ate;
  return { x: p(a.x, c.x, b.x), y: p(a.y, c.y, b.y) };
}
