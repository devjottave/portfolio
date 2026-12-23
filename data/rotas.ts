import { CIDADES, type Cidade } from "./cidades";

export const cidade = (nome: string): Cidade => CIDADES.find((c) => c.nome === nome) ?? CIDADES[0];

export function distanciaKm(a: Cidade, b: Cidade): number {
  const rad = (g: number) => (g * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) * 1.3);
}
