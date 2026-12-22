import { CONTORNO_SC, MAPA } from "@/data/mapa";
import { cidade, pontoNaCurva } from "@/data/rotas";

export type Alvo = { x: number; y: number; cor: string; peso: number };
export type Forma = { largura: number; altura: number; alvos: Alvo[] };

type Desenho = (ctx: CanvasRenderingContext2D) => void;

function amostrar(largura: number, altura: number, quantidade: number, desenhar: Desenho): Alvo[] {
  const tela = document.createElement("canvas");
  tela.width = largura;
  tela.height = altura;
  const ctx = tela.getContext("2d", { willReadFrequently: true })!;
  desenhar(ctx);
  const { data } = ctx.getImageData(0, 0, largura, altura);
  let area = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 120) area++;
  const passo = Math.max(1, Math.sqrt(area / quantidade));
  const alvos: Alvo[] = [];
  for (let y = passo / 2; y < altura; y += passo)
    for (let x = passo / 2; x < largura; x += passo) {
      const i = (Math.floor(y) * largura + Math.floor(x)) * 4;
      if (data[i + 3] > 120) alvos.push({ x: x / largura, y: y / altura, cor: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`, peso: 1 });
    }
  return alvos;
}

function completar(alvos: Alvo[], total: number): Alvo[] {
  const lista = alvos.slice();
  while (lista.length > total) lista.splice(Math.floor(Math.random() * lista.length), 1);
  const base = lista.length;
  while (lista.length < total) lista.push({ ...lista[Math.floor(Math.random() * base)] });
  return lista.map((a) => ({ a, chave: a.x + Math.random() * 0.12 })).sort((p, q) => p.chave - q.chave).map((p) => p.a);
}

function marca(total: number): Forma {
  const largura = 1400;
  const altura = 420;
  const alvos = amostrar(largura, altura, total, (ctx) => {
    ctx.fillStyle = "#fff";
    ctx.font = "300 296px Poppins";
    const leve = ctx.measureText("dev").width;
    ctx.font = "700 296px Poppins";
    const inicio = (largura - leve - ctx.measureText(".jotta").width) / 2;
    ctx.fillText(".jotta", inicio + leve, 296);
    ctx.font = "300 296px Poppins";
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#fff";
    ctx.fillText("dev", inicio, 296);
    ctx.strokeText("dev", inicio, 296);
  });
  return { largura, altura, alvos: completar(alvos, total) };
}

function mapa(total: number): Forma {
  const a = cidade("Mafra");
  const b = cidade("Chapecó");
  const naRota = Math.round(total * 0.16);
  const fundo = amostrar(MAPA.largura, MAPA.altura, total - naRota, (ctx) => {
    ctx.fillStyle = "#5f8cf0";
    ctx.fill(new Path2D(CONTORNO_SC));
  });
  const rota: Alvo[] = Array.from({ length: naRota }, (_, i) => {
    const ponta = i < naRota * 0.4;
    const c = i % 2 ? a : b;
    const giro = Math.random() * 7;
    const raio = Math.sqrt(Math.random()) * 19;
    const p = ponta ? { x: c.x + Math.cos(giro) * raio, y: c.y + Math.sin(giro) * raio } : pontoNaCurva(a, b, Math.random());
    return { x: p.x / MAPA.largura, y: (p.y - (ponta ? 0 : 1) * Math.random() * 6) / MAPA.altura, cor: ponta ? "#fff" : "#ffc65c", peso: 1.5 };
  });
  return { largura: MAPA.largura, altura: MAPA.altura, alvos: completar([...fundo, ...rota], total) };
}

function bandeja(total: number): Forma {
  const largura = 900;
  const altura = 720;
  const alvos = amostrar(largura, altura, total, (ctx) => {
    ctx.lineCap = "round";
    ctx.fillStyle = "#49cf9f";
    ctx.beginPath();
    ctx.arc(450, 530, 330, Math.PI, 0);
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.arc(450, 530, 262, Math.PI * 1.1, Math.PI * 1.42);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    ctx.beginPath();
    ctx.arc(450, 168, 36, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(60, 566, 780, 52, 26);
    ctx.fill();
    ctx.strokeStyle = "#a8f0d3";
    ctx.lineWidth = 15;
    for (const x of [250, 660]) {
      ctx.beginPath();
      ctx.moveTo(x, 190);
      ctx.bezierCurveTo(x - 46, 140, x + 46, 100, x, 44);
      ctx.stroke();
    }
  });
  return { largura, altura, alvos: completar(alvos, total) };
}

function publicacao(total: number): Forma {
  const largura = 760;
  const altura = 860;
  const alvos = amostrar(largura, altura, total, (ctx) => {
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.roundRect(70, 30, 620, 800, 60);
    ctx.stroke();
    ctx.fillStyle = "#ff9580";
    ctx.beginPath();
    ctx.arc(150, 118, 36, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillRect(210, 104, 220, 26);
    ctx.fillStyle = "#ff9580";
    ctx.beginPath();
    ctx.roundRect(118, 190, 524, 430, 26);
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.font = "600 230px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.fillText("</>", 380, 482);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#ff6b6b";
    ctx.fill(new Path2D("M170 764C96 712 104 652 142 652c16 0 24 10 28 20 4-10 12-20 28-20 38 0 46 60-28 112z"));
    ctx.fillStyle = "#fff";
    ctx.fillRect(270, 668, 340, 24);
    ctx.fillRect(270, 718, 220, 24);
  });
  return { largura, altura, alvos: completar(alvos, total) };
}

async function tanque(total: number): Promise<Forma> {
  const imagem = new Image();
  imagem.src = "/tanque.webp";
  await imagem.decode();
  const { width: largura, height: altura } = imagem;
  return { largura, altura, alvos: completar(amostrar(largura, altura, total, (ctx) => ctx.drawImage(imagem, 0, 0)), total) };
}

export async function criarFormas(total: number): Promise<Forma[]> {
  await Promise.all(["300 40px Poppins", "700 40px Poppins"].map((f) => document.fonts.load(f)));
  const jogo = await tanque(total).catch(() => marca(total));
  return [marca(total), mapa(total), bandeja(total), publicacao(total), jogo];
}
