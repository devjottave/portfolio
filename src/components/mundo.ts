import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import { LARGURA, LETRAS } from "@/data/letras";
import type { Idioma, Textos } from "@/data/textos";
import type { Tema } from "./Preferencias";
import { criarTela, telaCardapio, telaComanda, telaMonitor, telaPost, type Tela } from "./telas";

export type Mundo = { vestir: (tema: Tema, t: Textos, idioma: Idioma, imediato: boolean) => void; encerrar: () => void };
type Alvo = { malha: T.Object3D; bater: (direcao: T.Vector3, onde: T.Vector3) => void };
type Tanque = { grupo: T.Group; casco: T.Object3D; torre: T.Group; escala: number; recuo: number };
type Pose = { p: T.Vector3; l: T.Vector3; lado: number; alto: number };

const PASSO = 18;
const ESTACOES: Record<string, number> = { abertura: 0, monitor: 1, gestao: 2, studio: 3, jogo: 4, sobre: 5, contato: 5 };
const VERDE = "#c4ee4b";
const limitar = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (v: number) => { const x = limitar(v); return x * x * (3 - 2 * x); };
const giro = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export async function criarMundo(area: HTMLElement, vivo: () => boolean): Promise<Mundo> {
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toque = matchMedia("(hover: none)").matches;
  const render = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  let nitidez = Math.min(devicePixelRatio, toque ? 1.6 : 1.75);
  render.setPixelRatio(nitidez);
  render.shadowMap.enabled = true;
  render.toneMapping = T.NeutralToneMapping;

  const modelo = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync("/tanque.glb");
  if (!vivo()) {
    render.dispose();
    throw new Error("encerrado");
  }
  area.prepend(render.domElement);

  const cena = new T.Scene();
  const fundo = new T.Color("#0b0c0f");
  const fundoAlvo = new T.Color("#0b0c0f");
  cena.background = fundo;
  const neblina = new T.Fog(fundo, 16, 44);
  cena.fog = neblina;
  const ambiente = new T.PMREMGenerator(render);
  cena.environment = ambiente.fromScene(new RoomEnvironment(), 0.02).texture;
  const camera = new T.PerspectiveCamera(30, 1, 0.1, 120);
  const sol = new T.DirectionalLight("#ffffff", 2.4);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  sol.shadow.radius = 6;
  sol.shadow.bias = -0.0006;
  sol.shadow.normalBias = 0.03;
  Object.assign(sol.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 1, far: 30 });
  const contra = new T.DirectionalLight("#ffffff", 1.6);
  cena.add(sol, sol.target, contra, contra.target);

  const espelho = new Reflector(new T.PlaneGeometry(260, 90), { textureWidth: 512, textureHeight: 512, clipBias: 0.002, multisample: 2 });
  (espelho.material as T.Material).toneMapped = false;
  espelho.rotation.x = -Math.PI / 2;
  espelho.position.set(PASSO * 2, 0, -8);
  const verniz = new T.Mesh(new T.PlaneGeometry(260, 90), new T.MeshBasicMaterial({ color: fundo, transparent: true, opacity: 0.8, toneMapped: false, depthWrite: false }));
  verniz.rotation.x = -Math.PI / 2;
  verniz.position.set(PASSO * 2, 0.003, -8);
  verniz.renderOrder = 1;
  const sombra = new T.Mesh(new T.PlaneGeometry(260, 90), new T.ShadowMaterial({ opacity: 0.4, depthWrite: false }));
  sombra.rotation.x = -Math.PI / 2;
  sombra.position.set(PASSO * 2, 0.006, -8);
  sombra.receiveShadow = true;
  sombra.renderOrder = 2;
  cena.add(espelho, verniz, sombra);

  const mat = (cor: string, extra: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ color: cor, roughness: 0.42, ...extra });
  function por(pai: T.Object3D, forma: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(forma, material);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    pai.add(m);
    return m;
  }
  const bloco = (pai: T.Object3D, l: number, h: number, p: number, material: T.Material, x = 0, y = 0, z = 0, r = 0.05) => por(pai, new RoundedBoxGeometry(l, h, p, 4, r), material, x, y, z);
  function visor(pai: T.Object3D, tela: Tela, l: number, h: number, x: number, y: number, z: number) {
    const m = por(pai, new T.PlaneGeometry(l, h), new T.MeshBasicMaterial({ map: tela.textura, toneMapped: false }), x, y, z);
    m.castShadow = m.receiveShadow = false;
    return m;
  }
  function estacao(i: number) {
    const g = new T.Group();
    g.position.x = i * PASSO;
    cena.add(g);
    return g;
  }
  const aro = mat("#8b919c", { metalness: 0.9, roughness: 0.25 });
  function painel(pai: T.Object3D, cor: string) {
    const disco = por(pai, new T.CylinderGeometry(2.3, 2.3, 0.22, 96).rotateX(Math.PI / 2), mat(cor, { roughness: 0.85, envMapIntensity: 0.55 }), 0, 2.36, -3);
    por(pai, new T.TorusGeometry(2.3, 0.11, 20, 96), disco.material, 0, 2.36, -3);
    por(pai, new T.TorusGeometry(2.72, 0.025, 12, 120), aro, 0, 2.36, -3.1);
  }

  const tinta = mat("#f6f7f9", { roughness: 0.26 });
  const tintaAlvo = new T.Color("#f6f7f9");
  const escalaLetra = 8.7 / LARGURA;
  const marca = new T.Group();
  cena.add(marca);
  const leitor = new SVGLoader();
  const letras = LETRAS.map(({ x, d }, i) => {
    const { paths } = leitor.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
    const formas = paths.flatMap((p) => p.toShapes());
    const forma = new T.ExtrudeGeometry(formas, { depth: i < 3 ? 150 : 230, bevelThickness: 16, bevelSize: 12, bevelSegments: 4, curveSegments: 14 });
    forma.computeBoundingBox();
    const meio = forma.boundingBox!.getCenter(new T.Vector3());
    forma.translate(-meio.x, -meio.y, -meio.z);
    forma.scale(escalaLetra, escalaLetra, escalaLetra);
    forma.computeBoundingBox();
    const m = por(marca, forma, tinta);
    const casaX = (x + meio.x - LARGURA / 2) * escalaLetra;
    const casaY = meio.y * escalaLetra + 0.98;
    const metade = forma.boundingBox!.getSize(new T.Vector3()).y / 2;
    return { m, metade, casaX, casaY, x: casaX, y: casaY, des: new T.Vector3(0, calmo ? 0 : 5 + i * 0.9, 0), vel: new T.Vector3(), rot: new T.Vector3(calmo ? 0 : 0.6 - (i % 3) * 0.5, 0, 0), vr: new T.Vector3(), sob: false };
  });

  function novoTanque(escala: number): Tanque {
    const base = modelo.scene.clone(true);
    const casco = base.getObjectByName("hull")!;
    const cupula = base.getObjectByName("turret")!;
    const grupo = new T.Group();
    const torre = new T.Group();
    torre.position.set(0, 0.465, -0.11);
    cupula.position.sub(torre.position);
    torre.add(cupula);
    grupo.add(casco, torre);
    grupo.scale.setScalar(escala);
    grupo.traverse((o) => { o.castShadow = o.receiveShadow = true; });
    return { grupo, casco, torre, escala, recuo: 0 };
  }

  const heroi = novoTanque(1.55);
  heroi.grupo.position.set(6.5, 0, 2.3);
  heroi.grupo.rotation.y = -Math.PI / 2;
  cena.add(heroi.grupo);

  const e1 = estacao(1);
  painel(e1, "#ffc21f");
  const nota = new T.Group();
  nota.position.set(-0.1, 0, -0.35);
  e1.add(nota);
  const metal = mat("#cfd4dd", { metalness: 0.75, roughness: 0.3 });
  const preto = mat("#17191e", { roughness: 0.35 });
  bloco(nota, 3.7, 0.13, 2.4, metal, 0, 0.07, 0, 0.06);
  const teclas = new T.InstancedMesh(new RoundedBoxGeometry(0.23, 0.03, 0.21, 2, 0.014), preto, 48);
  const molde = new T.Object3D();
  for (let i = 0; i < 48; i++) {
    molde.position.set(-1.48 + (i % 12) * 0.269, 0.145, -0.76 + Math.floor(i / 12) * 0.262);
    molde.updateMatrix();
    teclas.setMatrixAt(i, molde.matrix);
  }
  nota.add(teclas);
  bloco(nota, 1.15, 0.012, 0.66, mat("#b9bfca", { metalness: 0.7, roughness: 0.25 }), 0, 0.137, 0.76, 0.005);
  const tampa = new T.Group();
  tampa.position.set(0, 0.14, -1.17);
  nota.add(tampa);
  bloco(tampa, 3.7, 2.42, 0.08, metal, 0, 1.22, -0.01, 0.04);
  bloco(tampa, 3.66, 2.38, 0.05, preto, 0, 1.22, 0.02, 0.024);
  const telaNota = criarTela(1280, 800);
  visor(tampa, telaNota, 3.48, 2.175, 0, 1.23, 0.048);

  const guincho = new T.Group();
  e1.add(guincho);
  const branco = mat("#f6f7f9");
  const vermelho = mat("#ff4b3a", { roughness: 0.3 });
  const azul = mat("#3b62ff", { roughness: 0.25 });
  const vidro = mat("#16202e", { roughness: 0.08, metalness: 0.4 });
  bloco(guincho, 2.1, 0.13, 0.86, branco, -0.25, 0.43, 0, 0.04);
  bloco(guincho, 2.95, 0.12, 0.5, preto, 0.1, 0.32, 0, 0.04);
  bloco(guincho, 0.62, 0.82, 0.84, vermelho, 1.06, 0.76, 0, 0.09);
  bloco(guincho, 0.42, 0.44, 0.82, vermelho, 1.4, 0.55, 0, 0.09);
  bloco(guincho, 0.06, 0.34, 0.68, vidro, 1.365, 0.96, 0, 0.02);
  bloco(guincho, 0.32, 0.3, 0.86, vidro, 1.12, 0.95, 0, 0.03);
  bloco(guincho, 0.16, 0.1, 0.5, mat("#ffb02e", { emissive: "#ff9a00", emissiveIntensity: 1.6 }), 1.02, 1.21, 0, 0.04);
  for (const z of [-0.27, 0.27]) bloco(guincho, 0.05, 0.12, 0.17, mat("#fff", { emissive: "#fff5d0", emissiveIntensity: 1.4 }), 1.6, 0.56, z, 0.02);
  bloco(guincho, 1.55, 0.26, 0.74, azul, -0.38, 0.74, 0, 0.11);
  bloco(guincho, 0.85, 0.28, 0.66, vidro, -0.44, 0.95, 0, 0.12);
  bloco(guincho, 0.7, 0.06, 0.62, azul, -0.44, 1.09, 0, 0.03);
  const rodas: T.Object3D[] = [];
  const pneu = new T.CylinderGeometry(0.22, 0.22, 0.16, 28).rotateX(Math.PI / 2);
  const calota = new T.CylinderGeometry(0.11, 0.11, 0.17, 6).rotateX(Math.PI / 2);
  for (const x of [-0.95, -0.47, 1.12]) for (const z of [-0.38, 0.38]) {
    const r = new T.Group();
    r.position.set(x, 0.22, z);
    por(r, pneu, preto);
    por(r, calota, metal);
    guincho.add(r);
    rodas.push(r);
  }
  const rodaCarro = new T.CylinderGeometry(0.13, 0.13, 0.12, 22).rotateX(Math.PI / 2);
  for (const x of [-0.86, 0.1]) for (const z of [-0.33, 0.33]) por(guincho, rodaCarro, preto, x, 0.62, z);

  function celular(tela: Tela) {
    const g = new T.Group();
    bloco(g, 1.3, 2.7, 0.13, preto, 0, 0, 0, 0.064);
    visor(g, tela, 1.2, 2.597, 0, 0, 0.0665);
    return g;
  }
  const e2 = estacao(2);
  painel(e2, "#f2401f");
  const telaCel = criarTela(780, 1688);
  const cel = celular(telaCel);
  e2.add(cel);
  const comandas = ["#ffc928", "#8fd3f2", VERDE].map((cor) => {
    const tela = criarTela(620, 400);
    const g = new T.Group();
    bloco(g, 1.75, 1.13, 0.07, branco, 0, 0, 0, 0.034);
    visor(g, tela, 1.67, 1.077, 0, 0, 0.037);
    e2.add(g);
    return { g, tela, cor };
  });
  const DESTINOS = [new T.Vector3(-1.72, 2.72, 0.35), new T.Vector3(1.66, 2.6, 0.2), new T.Vector3(1.6, 1.1, 0.7)];
  const prato = new T.Group();
  por(prato, new T.CylinderGeometry(0.72, 0.5, 0.08, 56), branco, 0, 0.04, 0);
  por(prato, new T.TorusGeometry(0.69, 0.03, 12, 56).rotateX(Math.PI / 2), branco, 0, 0.09, 0);
  const frito = mat("#e8982f", { roughness: 0.75 });
  for (let i = 0; i < 9; i++) {
    const f = por(prato, new T.IcosahedronGeometry(0.17, 2), frito, Math.cos(i * 2.4) * 0.3 * (i ? 1 : 0), 0.17 + (i > 5 ? 0.12 : 0), Math.sin(i * 2.4) * 0.3 * (i ? 1 : 0));
    f.scale.set(1.35, 0.72, 0.8);
    f.rotation.y = i * 1.3;
  }
  const limao = por(prato, new T.CylinderGeometry(0.14, 0.14, 0.05, 24), mat("#8ed04b"), 0.36, 0.24, 0.28);
  limao.rotation.set(1.1, 0, 0.3);
  prato.position.set(-1.7, 0, 1);
  e2.add(prato);

  const e3 = estacao(3);
  const roda = new T.Group();
  roda.position.y = 1.75;
  e3.add(roda);
  const posts = Array.from({ length: 12 }, (_, i) => {
    const tela = criarTela(560, 700);
    const g = new T.Group();
    const nivel = i % 2;
    const a = (i / 12) * Math.PI * 2;
    bloco(g, 1.24, 1.55, 0.06, preto, 0, 0, 0, 0.028);
    visor(g, tela, 1.2, 1.5, 0, 0, 0.032);
    const costas = visor(g, tela, 1.2, 1.5, 0, 0, -0.032);
    costas.rotation.y = Math.PI;
    g.position.set(Math.sin(a) * 2.25, nivel ? 0.86 : -0.82, Math.cos(a) * 2.25);
    g.rotation.y = a;
    roda.add(g);
    return { g, tela, i };
  });

  const e4 = estacao(4);
  painel(e4, "#4bb4ee");
  const ilha = new T.Group();
  e4.add(ilha);
  por(ilha, new T.CylinderGeometry(2.55, 2.35, 0.36, 64), mat("#7a5233", { roughness: 0.9 }), 0, 0.18, 0);
  por(ilha, new T.CylinderGeometry(2.6, 2.57, 0.14, 64), mat("#86c944", { roughness: 0.85 }), 0, 0.41, 0);
  por(ilha, new T.CylinderGeometry(1.7, 1.7, 0.02, 64), mat("#e6c67f", { roughness: 0.9 }), 0, 0.485, 0.15);
  const folha = mat("#3f9a4a", { roughness: 0.85 });
  const tronco = mat("#8a5a34", { roughness: 0.9 });
  for (const [x, z, k] of [[-2, -0.9, 1], [-1.35, -1.75, 1.25], [-0.3, -2.1, 0.95], [0.75, -1.95, 1.3], [1.7, -1.35, 1.05], [2.15, -0.45, 0.8], [-2.25, 0.35, 0.7]]) {
    const a = new T.Group();
    por(a, new T.CylinderGeometry(0.07, 0.1, 0.4, 8), tronco, 0, 0.2, 0);
    por(a, new T.IcosahedronGeometry(0.42, 2), folha, 0, 0.75, 0).scale.y = 1.15;
    por(a, new T.IcosahedronGeometry(0.28, 2), folha, 0.24, 0.55, 0.1);
    a.position.set(x, 0.48, z);
    a.scale.setScalar(k);
    ilha.add(a);
  }
  const duelo = novoTanque(1.75);
  duelo.grupo.position.set(-0.15, 0.49, 0.35);
  duelo.grupo.rotation.y = 0.55;
  ilha.add(duelo.grupo);
  const madeira = mat("#c47f3f", { roughness: 0.8 });
  const ripa = mat("#94572a", { roughness: 0.8 });
  const caixotes = [[1.55, 0.4, 0.3], [-1.65, 0.75, 0.8], [1.15, -0.75, 1.1], [1.55, 1.15, 0.2], [-1.35, -0.6, 0.5]].map(([x, z, r]) => {
    const g = new T.Group();
    bloco(g, 0.52, 0.52, 0.52, madeira, 0, 0, 0, 0.02);
    for (const y of [-0.22, 0.22]) bloco(g, 0.57, 0.09, 0.57, ripa, 0, y, 0, 0.02);
    g.position.set(x, 0.76, z);
    g.rotation.y = r;
    ilha.add(g);
    return { g, volta: 0 };
  });

  const alvosMarca: Alvo[] = letras.map((l) => ({
    malha: l.m,
    bater(direcao) {
      l.vel.addScaledVector(direcao, 13).add(new T.Vector3((Math.random() - 0.5) * 4, 6, 0));
      l.vr.set(-9 * Math.random() - 5, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 12);
    },
  }));
  const alvosIlha: Alvo[] = caixotes.map((c) => ({
    malha: c.g,
    bater(_, onde) {
      c.g.visible = false;
      c.volta = 2.4;
      espalhar(onde, 14, 4.4, madeira, lasca);
      espalhar(onde, 9, 3, fogo);
    },
  }));

  type Pedaco = { m: T.Mesh; v: T.Vector3; vida: number };
  type Tiro = { m: T.Mesh; v: T.Vector3; falta: number; alvo?: Alvo; fim: T.Vector3 };
  const pedacos: Pedaco[] = [];
  const tiros: Tiro[] = [];
  const bola = new T.IcosahedronGeometry(0.1, 1);
  const lasca = new T.BoxGeometry(0.13, 0.13, 0.13);
  const bala = new T.SphereGeometry(0.1, 16, 12);
  const chumbo = mat("#3a3f49", { metalness: 0.6, roughness: 0.3 });
  const fogo = new T.MeshBasicMaterial({ color: "#ffb52e" });
  const fumaca = new T.MeshBasicMaterial({ color: "#ffffff" });

  function espalhar(onde: T.Vector3, quantos: number, forca: number, material: T.Material, forma: T.BufferGeometry = bola) {
    for (let i = 0; i < quantos; i++) {
      const m = new T.Mesh(forma, material);
      m.position.copy(onde);
      m.scale.setScalar(0.5 + Math.random() * 0.9);
      cena.add(m);
      pedacos.push({ m, vida: 0.4 + Math.random() * 0.5, v: new T.Vector3((Math.random() - 0.5) * forca, Math.random() * forca * 0.8, (Math.random() - 0.5) * forca) });
    }
  }

  const poses: Record<string, (k: number, estreito: boolean) => Pose> = {
    abertura: (_, e) => e
      ? { p: new T.Vector3(0, 2.8, 25), l: new T.Vector3(0, 2, 0), lado: 0, alto: 0.2 }
      : { p: new T.Vector3(0, 1.9, 12.4), l: new T.Vector3(0, 1.45, 0), lado: 0, alto: 0.12 },
    contato: (_, e) => e
      ? { p: new T.Vector3(-3, 1.2, 25), l: new T.Vector3(0, 2, 0), lado: 0, alto: 0.2 }
      : { p: new T.Vector3(3.4, 0.9, 12.2), l: new T.Vector3(0.1, 1.45, 0), lado: 0, alto: 0.12 },
    monitor: (k, e) => volta(1, 0.45 - k * 0.6, 2.9 - k * 0.6, 11.4 - k * 0.9, 1.6, e, -0.2),
    gestao: (k, e) => volta(2, -0.45 + k * 0.65, 1.9 + k * 0.7, 11.4 - k * 0.8, 1.85, e, 0.2),
    studio: (k, e) => volta(3, 0.25 - k * 0.4, 1.3 + k * 1.3, 11.2 - k * 0.8, 1.75, e, -0.2),
    jogo: (k, e) => volta(4, -0.4 + k * 0.65, 3.7 - k * 1.1, 11.8 - k * 1.1, 1.65, e, 0.2),
  };
  poses.sobre = poses.contato;
  function volta(i: number, angulo: number, altura: number, longe: number, olhar: number, e: boolean, lado: number): Pose {
    const d = e ? longe * 1.92 : longe;
    return { p: new T.Vector3(i * PASSO + Math.sin(angulo) * d, e ? altura * 1.35 : altura, Math.cos(angulo) * d), l: new T.Vector3(i * PASSO, olhar, 0), lado: e ? 0 : lado, alto: e ? 0.235 : 0 };
  }

  let secoes: { nome: string; topo: number; h: number }[] = [];
  let largura = 1;
  let altura = 1;
  let estreito = false;
  function medir() {
    largura = area.clientWidth;
    altura = area.clientHeight;
    render.setSize(largura, altura, false);
    estreito = largura / altura < 0.95;
    camera.aspect = largura / altura;
    camera.fov = estreito ? 30 : limitar(30 * (1.78 / camera.aspect), 30, 50);
    const r = Math.min(1, nitidez) * (toque ? 0.5 : 0.7);
    espelho.getRenderTarget().setSize(Math.round(largura * r), Math.round(altura * r));
    neblina.near = estreito ? 32 : 16;
    neblina.far = estreito ? 70 : 44;
    const linha1 = letras.slice(0, 3);
    const fator = estreito ? 1 : 0;
    letras.forEach((l, i) => {
      const grupo = i < 3 ? linha1 : letras.slice(3);
      const a = grupo[0].casaX;
      const b = grupo[grupo.length - 1].casaX;
      l.x = l.casaX - fator * (a + b) / 2;
      l.y = l.casaY + (i < 3 ? fator * 1.75 : 0);
    });
    secoes = [...document.querySelectorAll<HTMLElement>("[data-cena]")].map((s) => {
      const c = s.getBoundingClientRect();
      return { nome: s.dataset.cena!, topo: c.top + scrollY, h: c.height };
    });
  }

  const local: Record<string, number> = {};
  const entrada: Record<string, number> = {};
  function ler(y: number) {
    let i = 0;
    secoes.forEach((s, n) => { if (s.topo <= y + 1) i = n; });
    const s = secoes[i];
    const k = s.h > altura + 2 ? limitar((y - s.topo) / (s.h - altura)) : 0;
    const passagem = limitar((y + altura - (s.topo + s.h)) / altura);
    secoes.forEach((x, n) => { local[x.nome] = n < i ? 1 : n > i ? 0 : k; entrada[x.nome] = n <= i ? 1 : n === i + 1 ? passagem : 0; });
    const prox = secoes[i + 1];
    const a = poses[s.nome](k, estreito);
    if (!prox || !passagem) return { pose: a, nome: s.nome };
    const b = poses[prox.nome](0, estreito);
    const m = suave(passagem);
    a.p.lerp(b.p, m);
    a.p.z += Math.sin(m * Math.PI) * (ESTACOES[s.nome] === ESTACOES[prox.nome] ? 0 : 3.5);
    a.p.y += Math.sin(m * Math.PI) * 0.8;
    a.l.lerp(b.l, m);
    a.lado += (b.lado - a.lado) * m;
    a.alto += (b.alto - a.alto) * m;
    return { pose: a, nome: m > 0.5 ? prox.nome : s.nome };
  }

  const ponteiro = new T.Vector2(0.45, -0.25);
  const leve = new T.Vector2();
  let tocou = false;
  const raio = new T.Raycaster();
  const chao = new T.Plane(new T.Vector3(0, 1, 0), -0.4);
  const parede = new T.Plane(new T.Vector3(0, 0, 1), 0);
  const mira = new T.Vector3(3, 0.5, 4);
  let alvoSob: Alvo | undefined;
  let nome = "abertura";
  const naMarca = () => nome === "abertura" || nome === "contato";

  function mirar() {
    raio.setFromCamera(ponteiro, camera);
    const alvos = naMarca() ? alvosMarca : nome === "jogo" ? alvosIlha.filter((a) => a.malha.visible) : [];
    const batida = raio.intersectObjects(alvos.map((a) => a.malha), true)[0];
    alvoSob = batida && alvos.find((a) => { let o: T.Object3D | null = batida.object; while (o && o !== a.malha) o = o.parent; return !!o; });
    if (batida) { mira.copy(batida.point); return; }
    chao.constant = nome === "jogo" ? -0.9 : -0.4;
    const p = raio.ray.intersectPlane(chao, new T.Vector3());
    if (p && p.z > -1.5) mira.copy(p);
    else raio.ray.intersectPlane(parede, mira);
  }
  function mover(e: PointerEvent) {
    ponteiro.set((e.clientX / largura) * 2 - 1, 1 - (e.clientY / altura) * 2);
    tocou = true;
  }
  let ultimo = 0;
  function atirar(e: MouseEvent) {
    if ((e.target as Element).closest?.("a, button, dialog, .topo, .sobre")) return;
    const tanque = naMarca() ? heroi : nome === "jogo" ? duelo : null;
    if (!tanque || performance.now() - ultimo < 240) return;
    ultimo = performance.now();
    ponteiro.set((e.clientX / largura) * 2 - 1, 1 - (e.clientY / altura) * 2);
    tocou = true;
    mirar();
    const eixo = tanque.torre.getWorldPosition(new T.Vector3());
    const rumo = Math.atan2(mira.x - eixo.x, mira.z - eixo.z);
    tanque.torre.rotation.y = rumo - tanque.grupo.rotation.y;
    const boca = eixo.clone().add(new T.Vector3(Math.sin(rumo), 0.2, Math.cos(rumo)).multiplyScalar(0.62 * tanque.escala));
    const direcao = mira.clone().sub(boca);
    const falta = direcao.length();
    direcao.normalize();
    const m = new T.Mesh(bala, chumbo);
    m.position.copy(boca);
    m.castShadow = true;
    cena.add(m);
    tiros.push({ m, v: direcao.multiplyScalar(17), falta, alvo: alvoSob, fim: mira.clone() });
    espalhar(boca, 7, 2, fumaca);
    tanque.recuo = 1;
  }

  let pedido = [0, 0, 0, 0].join();
  let ultimaTela = -1;
  let textos: Textos;
  let lingua: Idioma = "pt";
  function vestir(tema: Tema, t: Textos, idioma: Idioma, imediato: boolean) {
    const claro = tema === "claro";
    fundoAlvo.set(claro ? "#e8eaee" : "#0b0c0f");
    tintaAlvo.set(claro ? "#15171b" : "#f6f7f9");
    if (imediato || calmo) { fundo.copy(fundoAlvo); tinta.color.copy(tintaAlvo); }
    cena.environmentIntensity = claro ? 0.8 : 0.5;
    sol.intensity = claro ? 2.2 : 2.5;
    contra.intensity = claro ? 0.8 : 2.2;
    sombra.material.opacity = claro ? 0.2 : 0.5;
    verniz.material.opacity = claro ? 0.8 : 0.76;
    fumaca.color.set(claro ? "#ffffff" : "#d9dde5");
    textos = t;
    lingua = idioma;
    ultimaTela = -1;
    pedido = "";
    const g = t.gestao;
    const listas = [[`1 ${g.cardapio[0][0].toLowerCase()}`, g.mesa], [`2 ${g.cardapio[2][1]}`, g.mesa], [g.mesa, `${g.paga}`]];
    comandas.forEach((c, i) => c.tela.pintar(telaComanda([g.Cozinha, g.Bar, g.caixa][i], listas[i], c.cor)));
    posts.forEach((p) => p.tela.pintar(telaPost(t.studio.capas[p.i % 6], p.i % 4 < 2)));
  }

  let y = scrollY;
  let quadro = 0;
  let antes = performance.now();
  let tempo = 0;
  let lentos = 0;
  let contados = 0;
  const lerPose = { p: new T.Vector3(), l: new T.Vector3() };

  function girarTorre(tk: Tanque, d: number) {
    const eixo = tk.torre.getWorldPosition(new T.Vector3());
    const erro = giro(Math.atan2(mira.x - eixo.x, mira.z - eixo.z) - tk.grupo.rotation.y - tk.torre.rotation.y);
    tk.torre.rotation.y += erro * Math.min(1, d * 8);
    tk.recuo = Math.max(0, tk.recuo - d * 4.5);
    tk.casco.rotation.x = -tk.recuo * 0.07;
    tk.torre.position.z = -0.11 - tk.recuo * 0.05;
  }

  function ciclo(agora: number) {
    quadro = requestAnimationFrame(ciclo);
    const real = (agora - antes) / 1000;
    antes = agora;
    if (document.querySelector("dialog[open]")) return;
    const d = Math.min(0.045, real);
    tempo += calmo ? 0 : d;
    y = calmo ? scrollY : y + (scrollY - y) * (1 - Math.exp(-d * 6.5));
    const lido = ler(y);
    nome = lido.nome;
    const perto = naMarca() ? "marca" : "projeto";
    if (area.dataset.perto !== perto) area.dataset.perto = perto;
    const sobre = secoes.find((s) => s.nome === "sobre");
    if (sobre && y > sobre.topo + 60 && y + altura < sobre.topo + sobre.h - 60) return;

    leve.lerp(tocou && !toque && !calmo ? ponteiro : new T.Vector2(), 1 - Math.exp(-d * 4));
    lerPose.p.copy(lido.pose.p);
    lerPose.p.x += leve.x * 0.75;
    lerPose.p.y = Math.max(0.5, lerPose.p.y + leve.y * 0.35);
    lerPose.l.copy(lido.pose.l);
    camera.position.copy(lerPose.p);
    camera.lookAt(lerPose.l);
    camera.setViewOffset(largura, altura, lido.pose.lado * largura, lido.pose.alto * altura, largura, altura);
    camera.updateMatrixWorld();
    sol.target.position.set(lerPose.l.x, 0.5, 0);
    sol.position.set(lerPose.l.x - 4.5, 9.5, 7.5);
    contra.target.position.copy(sol.target.position);
    contra.position.set(lerPose.l.x + 5, 5, -7);
    const passo = 1 - Math.exp(-d * 5);
    fundo.lerp(fundoAlvo, passo);
    neblina.color.copy(fundo);
    verniz.material.color.copy(fundo);
    tinta.color.lerp(tintaAlvo, passo);
    mirar();

    if (naMarca()) {
      letras.forEach((l, i) => {
        const sob = !toque && alvoSob?.malha === l.m;
        if (sob && !l.sob) { l.vel.y += 3.6; l.vr.y += 5; }
        l.sob = sob;
        l.vel.addScaledVector(l.des, -62 * d).multiplyScalar(Math.exp(-d * 6.5));
        l.des.addScaledVector(l.vel, d);
        l.vr.addScaledVector(l.rot, -46 * d).multiplyScalar(Math.exp(-d * 4.6));
        l.rot.addScaledVector(l.vr, d);
        l.m.position.set(l.x + l.des.x, Math.max(l.metade + 0.04, l.y + l.des.y + Math.sin(tempo * 1.1 + i * 0.7) * 0.05), l.des.z);
        l.m.rotation.set(l.rot.x, l.rot.y + leve.x * 0.12, l.rot.z);
      });
      const vai = tocou ? limitar(mira.x, estreito ? -1.6 : 0.6, estreito ? 1.6 : 4) : (estreito ? 0.6 : 2.8) + Math.sin(tempo * 0.5) * 0.7;
      const falta = vai - heroi.grupo.position.x;
      const rumo = falta > 0 ? Math.PI / 2 : -Math.PI / 2;
      const anda = Math.abs(falta) > 0.12;
      const g = heroi.grupo;
      if (anda) {
        g.rotation.y += giro(rumo - g.rotation.y) * Math.min(1, d * 6);
        g.position.x += limitar(falta, -1, 1) * d * 3 * Math.abs(Math.sin(g.rotation.y));
        g.position.y = Math.abs(Math.sin(agora * 0.02)) * 0.02;
      } else g.rotation.y += giro((falta > 0 ? 0.75 : -0.75) * Math.sign(rumo) * Math.sign(falta) - g.rotation.y) * Math.min(1, d * 1.6);
      girarTorre(heroi, d);
    }

    const q1 = entrada.monitor * 0.45 + local.monitor;
    tampa.rotation.x = T.MathUtils.lerp(1.52, -0.26, suave((q1 - 0.1) / 0.65));
    const avanco = limitar((q1 - 0.5) / 0.75);
    if (entrada.monitor && Math.abs(avanco - ultimaTela) > 0.004) {
      ultimaTela = avanco;
      telaNota.pintar(telaMonitor(textos, avanco));
    }
    const gx = T.MathUtils.lerp(7.5, 1.05, suave((q1 - 0.2) / 0.85));
    rodas.forEach((r) => { r.rotation.z = -gx / 0.22; });
    guincho.position.set(gx, 0, 1.75);
    guincho.rotation.y = Math.PI - 0.12;

    const q2 = entrada.gestao * 0.35 + local.gestao;
    cel.position.set(0, 1.62 + Math.sin(tempo * 1.2) * 0.05, 0.3);
    cel.rotation.set(-0.06, T.MathUtils.lerp(-2.6, 0.16, suave(q2 / 0.62)), 0);
    const qtd = [q2 > 0.5 ? 1 : 0, 0, q2 > 0.66 ? 2 : q2 > 0.58 ? 1 : 0, 0];
    if (entrada.gestao && qtd.join() !== pedido) {
      pedido = qtd.join();
      telaCel.pintar(telaCardapio(textos, lingua, qtd));
    }
    comandas.forEach((c, i) => {
      const k = suave((q2 - 0.74 - i * 0.12) / 0.26);
      c.g.visible = k > 0.01;
      c.g.position.lerpVectors(cel.position, DESTINOS[i], k);
      c.g.position.y += Math.sin(k * Math.PI) * 0.5 + Math.sin(tempo * 1.3 + i * 2) * 0.05 * k;
      c.g.scale.setScalar(0.2 + k * 0.8);
      c.g.rotation.set(0, (i === 0 ? 0.22 : -0.22) + (1 - k) * 3, (1 - k) * 0.5);
    });
    prato.rotation.y = tempo * 0.25;

    roda.rotation.y = tempo * 0.16 - local.studio * 2.6 - entrada.studio * 1.2;
    const abre = suave(entrada.studio * 1.1);
    posts.forEach((p) => {
      const a = (p.i / 12) * Math.PI * 2;
      const r = 2.25 * (0.25 + abre * 0.75);
      p.g.position.set(Math.sin(a) * r, (p.i % 2 ? 0.86 : -0.82) + Math.sin(tempo + p.i) * 0.03, Math.cos(a) * r);
    });

    ilha.rotation.y = T.MathUtils.lerp(-0.9, 0, suave(entrada.jogo * 0.5 + local.jogo * 1.2));
    if (nome === "jogo") {
      ilha.updateMatrixWorld();
      const guarda = duelo.grupo.rotation.y;
      duelo.grupo.rotation.y += ilha.rotation.y;
      const giroMundo = duelo.grupo.rotation.y;
      duelo.grupo.rotation.y = guarda;
      const eixo = duelo.torre.getWorldPosition(new T.Vector3());
      const erro = giro(Math.atan2(mira.x - eixo.x, mira.z - eixo.z) - giroMundo - duelo.torre.rotation.y);
      duelo.torre.rotation.y += erro * Math.min(1, d * 8);
      duelo.recuo = Math.max(0, duelo.recuo - d * 4.5);
      duelo.casco.rotation.x = -duelo.recuo * 0.07;
    }
    caixotes.forEach((c) => {
      if (c.volta > 0) {
        c.volta -= d;
        if (c.volta <= 0) { c.g.visible = true; c.g.scale.setScalar(0.01); }
      }
      if (c.g.visible && c.g.scale.x < 1) c.g.scale.setScalar(Math.min(1, c.g.scale.x + d * 4));
    });

    for (let i = tiros.length - 1; i >= 0; i--) {
      const s = tiros[i];
      s.m.position.addScaledVector(s.v, d);
      s.falta -= 17 * d;
      if (s.falta > 0) continue;
      if (s.alvo?.malha.visible) s.alvo.bater(s.v.clone().normalize(), s.fim);
      espalhar(s.fim, 10, 3.4, s.alvo ? fogo : fumaca);
      cena.remove(s.m);
      tiros.splice(i, 1);
    }
    for (let i = pedacos.length - 1; i >= 0; i--) {
      const p = pedacos[i];
      p.vida -= d;
      p.v.y -= d * 7;
      p.m.position.addScaledVector(p.v, d);
      p.m.position.y = Math.max(0.05, p.m.position.y);
      p.m.rotation.x += d * 6;
      if (p.vida < 0.22) p.m.scale.multiplyScalar(0.86);
      if (p.vida < 0) { cena.remove(p.m); pedacos.splice(i, 1); }
    }

    marca.visible = heroi.grupo.visible = Math.abs(lerPose.l.x) < PASSO * 0.75;
    [e1, e2, e3, e4].forEach((e) => { e.visible = Math.abs(lerPose.l.x - e.position.x) < PASSO * 0.75; });
    render.render(cena, camera);

    contados++;
    if (real > 0.027) lentos++;
    if (contados === 70) {
      if (lentos > 40) {
        if (nitidez > 0.8) { nitidez *= 0.78; render.setPixelRatio(nitidez); medir(); }
        else if (espelho.visible) { espelho.visible = false; verniz.material.transparent = false; }
      }
      contados = lentos = 0;
    }
  }

  const tamanho = new ResizeObserver(medir);
  tamanho.observe(area);
  tamanho.observe(document.body);
  addEventListener("pointermove", mover, { passive: true });
  addEventListener("click", atirar);
  medir();
  quadro = requestAnimationFrame(ciclo);

  return {
    vestir,
    encerrar() {
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      removeEventListener("pointermove", mover);
      removeEventListener("click", atirar);
      cena.traverse((o) => { if ((o as T.Mesh).isMesh) (o as T.Mesh).geometry.dispose(); });
      ambiente.dispose();
      espelho.dispose();
      render.dispose();
      render.domElement.remove();
    },
  };
}
