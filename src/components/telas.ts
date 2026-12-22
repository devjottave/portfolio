import { CanvasTexture, SRGBColorSpace } from "three";
import { reais } from "@/data/formato";
import { cidade, distanciaKm } from "@/data/rotas";
import type { Idioma, Textos } from "@/data/textos";

type Ctx = CanvasRenderingContext2D;
export type Tela = { textura: CanvasTexture; pintar: (desenho: (c: Ctx, l: number, h: number) => void) => void };

export function criarTela(l: number, h: number): Tela {
  const canvas = document.createElement("canvas");
  canvas.width = l;
  canvas.height = h;
  const c = canvas.getContext("2d")!;
  const textura = new CanvasTexture(canvas);
  textura.colorSpace = SRGBColorSpace;
  textura.anisotropy = 8;
  return { textura, pintar(desenho) { c.clearRect(0, 0, l, h); desenho(c, l, h); textura.needsUpdate = true; } };
}

function caixa(c: Ctx, x: number, y: number, l: number, h: number, r: number, cor: string) {
  c.fillStyle = cor;
  c.beginPath();
  c.roundRect(x, y, l, h, r);
  c.fill();
}
function escrever(c: Ctx, texto: string, x: number, y: number, corpo: number, cor: string, peso = 500, lado: CanvasTextAlign = "left") {
  c.font = `${peso} ${corpo}px Poppins`;
  c.fillStyle = cor;
  c.textAlign = lado;
  c.fillText(texto, x, y);
}
function quebrar(c: Ctx, texto: string, x: number, y: number, largura: number, corpo: number, cor: string, peso = 600) {
  c.font = `${peso} ${corpo}px Poppins`;
  let linha = "";
  let yy = y;
  for (const palavra of texto.split(" ")) {
    const teste = linha ? `${linha} ${palavra}` : palavra;
    if (c.measureText(teste).width > largura && linha) {
      escrever(c, linha, x, yy, corpo, cor, peso);
      yy += corpo * 1.24;
      linha = palavra;
    } else linha = teste;
  }
  escrever(c, linha, x, yy, corpo, cor, peso);
}
function marca(c: Ctx, x: number, y: number, corpo: number, cor: string) {
  escrever(c, "dev", x, y, corpo, cor, 300);
  const l = c.measureText("dev").width;
  escrever(c, ".jotta", x + l, y, corpo, cor, 700);
}

const VIAGENS: [string, string, string, number][] = [
  ["027", "Mafra", "Chapecó", 1],
  ["014", "Canoinhas", "Itaiópolis", 0.8],
  ["008", "Mafra", "Criciúma", 0.55],
  ["031", "Rio do Sul", "Blumenau", 1.2],
  ["022", "Mafra", "Joinville", 0.7],
];

export const telaMonitor = (t: Textos, avanco: number) => (c: Ctx, l: number, h: number) => {
  const m = t.monitor;
  c.fillStyle = "#14161b";
  c.fillRect(0, 0, l, h);
  escrever(c, m.hoje, 54, 98, 46, "#fff", 600);
  escrever(c, m.alertas, 940, 98, 34, "#fff", 600);
  let avisos = 0;
  VIAGENS.forEach(([frota, de, para, ritmo], i) => {
    const km = distanciaKm(cidade(de), cidade(para));
    const y = 140 + i * 126;
    const feito = Math.min(1, avanco * ritmo * 1.3);
    const rodado = Math.round(km * feito);
    const longa = km > 200 && rodado >= 100;
    caixa(c, 54, y, 830, 110, 24, longa ? "#ffc928" : "#22252c");
    const cor = longa ? "#111318" : "#fff";
    escrever(c, frota, 84, y + 66, 30, cor, 600);
    escrever(c, `${de} ${t.comum.ate} ${para}`, 180, y + 48, 27, cor, 500);
    escrever(c, `${rodado} km`, 852, y + 48, 29, cor, 600, "right");
    caixa(c, 180, y + 72, 672, 12, 6, longa ? "#d9a500" : "#3a3f49");
    if (feito > 0.02) caixa(c, 180, y + 72, 672 * feito, 12, 6, longa ? "#111318" : "#fff");
    if (longa) {
      const ay = 140 + avisos++ * 172;
      caixa(c, 940, ay, 290, 154, 24, "#ffc928");
      escrever(c, m.longa, 966, ay + 50, 27, "#111318", 600);
      escrever(c, `${t.comum.frota} ${frota}`, 966, ay + 88, 23, "#111318", 400);
      escrever(c, para, 966, ay + 122, 23, "#111318", 400);
    }
  });
};

export const telaCardapio = (t: Textos, idioma: Idioma, qtd: number[]) => (c: Ctx, l: number, h: number) => {
  const g = t.gestao;
  c.fillStyle = "#fff";
  c.fillRect(0, 0, l, h);
  caixa(c, 0, -60, l, 330, 60, "#ff6a48");
  escrever(c, g.mesa, 48, 130, 32, "#111318", 500);
  escrever(c, g.pergunta, 48, 200, 52, "#111318", 600);
  const precos = [58, 32, 12, 6];
  const cores = ["#ffb43a", "#ffd84f", "#ff8a2b", "#8fd3f2"];
  g.cardapio.forEach(([nome], i) => {
    const y = 330 + i * 230;
    caixa(c, 48, y, 160, 160, 44, cores[i]);
    c.fillStyle = "#ffffffb0";
    c.beginPath();
    c.arc(128, y + 80, 48, 0, 7);
    c.fill();
    escrever(c, nome, 240, y + 72, 36, "#111318", 600);
    escrever(c, reais(precos[i], idioma), 240, y + 122, 32, "#5c626e", 400);
    caixa(c, 648, y + 38, 84, 84, 28, qtd[i] ? "#ff6a48" : "#eceef2");
    escrever(c, qtd[i] ? String(qtd[i]) : "+", 690, y + 94, 38, "#111318", 600, "center");
  });
  const total = qtd.reduce((s, q, i) => s + q * precos[i], 0);
  caixa(c, 40, h - 210, l - 80, 140, 48, "#111318");
  escrever(c, g.botao, 86, h - 126, 38, "#fff", 600);
  escrever(c, reais(total, idioma), l - 86, h - 126, 38, "#fff", 600, "right");
};

export const telaComanda = (titulo: string, linhas: string[], cor: string) => (c: Ctx, l: number, h: number) => {
  c.fillStyle = "#fff";
  c.fillRect(0, 0, l, h);
  c.fillStyle = cor;
  c.fillRect(0, 0, l, 110);
  escrever(c, titulo, 40, 74, 46, "#111318", 600);
  linhas.forEach((x, i) => escrever(c, x, 40, 186 + i * 58, 36, "#111318", 500));
};

export const telaPost = (texto: string, claro: boolean) => (c: Ctx, l: number, h: number) => {
  c.fillStyle = claro ? "#f6f7f9" : "#2b2f38";
  c.fillRect(0, 0, l, h);
  const cor = claro ? "#111318" : "#f6f7f9";
  quebrar(c, texto, 48, 120, l - 90, 62, cor);
  marca(c, 48, h - 52, 34, cor);
};
