"use client";

import { useEffect, useRef, useState } from "react";
import type { BufferGeometry, Material, Mesh, Object3D, Vector3 } from "three";

const ALVOS: [number, number][] = [[1.9, 0.5], [-2, 0.3], [1.2, -1.9], [-1.4, -2], [2.7, -1.1]];
const TECLAS: Record<string, [number, number]> = {
  w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0],
  arrowup: [0, -1], arrowleft: [-1, 0], arrowdown: [0, 1], arrowright: [1, 0],
};

export function Tanktoons() {
  const area = useRef<HTMLDivElement>(null);
  const reiniciar = useRef<() => void>(() => {});
  const [acertos, setAcertos] = useState(0);
  const [estado, setEstado] = useState<"carregando" | "pronto" | "erro">("carregando");

  useEffect(() => {
    const caixa = area.current;
    if (!caixa) return;
    let vivo = true;
    let limpar = () => {};

    (async () => {
      const [T, { GLTFLoader }, { MeshoptDecoder }, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/addons/loaders/GLTFLoader.js"),
        import("three/addons/libs/meshopt_decoder.module.js"),
        import("three/addons/environments/RoomEnvironment.js"),
      ]);
      const modelo = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync("/tanque.glb");
      if (!vivo) return;

      const render = new T.WebGLRenderer({ antialias: true });
      render.setPixelRatio(Math.min(devicePixelRatio, 2));
      render.shadowMap.enabled = true;
      render.toneMapping = T.ACESFilmicToneMapping;
      caixa.prepend(render.domElement);

      const cena = new T.Scene();
      cena.background = new T.Color("#8ccdf2");
      const neblina = new T.Fog("#8ccdf2", 7, 15);
      cena.fog = neblina;
      const ambiente = new T.PMREMGenerator(render);
      cena.environment = ambiente.fromScene(new RoomEnvironment()).texture;
      cena.environmentIntensity = 0.5;
      const sol = new T.DirectionalLight("#fff3d6", 2.6);
      sol.position.set(3, 6, 3);
      sol.castShadow = true;
      sol.shadow.mapSize.set(1024, 1024);
      Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
      sol.shadow.radius = 5;
      cena.add(sol);
      const camera = new T.PerspectiveCamera(34, 1, 0.1, 40);

      const material = (cor: string) => new T.MeshStandardMaterial({ color: cor, roughness: 0.85 });
      const madeira = material("#b9783f");
      const ripa = material("#8a5428");
      const folha = material("#3f9a4a");
      const tronco = material("#7a5233");
      const chao = new T.Mesh(new T.CircleGeometry(24, 48), material("#79bb4c"));
      chao.rotation.x = -Math.PI / 2;
      chao.receiveShadow = true;
      const arena = new T.Mesh(new T.CircleGeometry(3.5, 64), material("#e2c27c"));
      arena.rotation.x = -Math.PI / 2;
      arena.position.y = 0.006;
      arena.receiveShadow = true;
      cena.add(chao, arena);
      for (let i = 0; i < 26; i++) {
        const angulo = Math.PI + (i / 25) * Math.PI + Math.sin(i * 7) * 0.06;
        const raio = 4.3 + ((i * 13) % 7) * 0.42;
        const arvore = new T.Group();
        const pe = new T.Mesh(new T.CylinderGeometry(0.07, 0.1, 0.4, 7), tronco);
        pe.position.y = 0.2;
        const copa = new T.Mesh(new T.IcosahedronGeometry(0.46, 1), folha);
        copa.position.y = 0.76;
        copa.scale.y = 1.15;
        arvore.add(pe, copa);
        arvore.position.set(Math.cos(angulo) * raio, 0, Math.sin(angulo) * raio);
        arvore.scale.setScalar(0.75 + ((i * 5) % 6) * 0.11);
        arvore.traverse((o) => { o.castShadow = true; });
        cena.add(arvore);
      }

      const tanque = new T.Group();
      const torre = new T.Group();
      torre.position.set(0, 0.465, -0.11);
      const casco = modelo.scene.getObjectByName("hull") as Object3D;
      const cupula = modelo.scene.getObjectByName("turret") as Object3D;
      cupula.position.sub(torre.position);
      torre.add(cupula);
      tanque.add(casco, torre);
      tanque.traverse((o) => { o.castShadow = true; });
      tanque.rotation.y = 0.35;
      cena.add(tanque);

      const caixote = () => {
        const g = new T.Group();
        const corpo = new T.Mesh(new T.BoxGeometry(0.46, 0.46, 0.46), madeira);
        g.add(corpo);
        for (const y of [-0.2, 0.2]) {
          const faixa = new T.Mesh(new T.BoxGeometry(0.5, 0.07, 0.5), ripa);
          faixa.position.y = y;
          g.add(faixa);
        }
        g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
        return g;
      };
      const alvos = ALVOS.map(([x, z], i) => {
        const g = caixote();
        g.position.set(x, 0.24, z);
        g.rotation.y = i * 0.7;
        cena.add(g);
        return g;
      });

      type Tiro = { malha: Mesh; velocidade: Vector3; vida: number };
      type Pedaco = { malha: Mesh; velocidade: Vector3; vida: number };
      const tiros: Tiro[] = [];
      const pedacos: Pedaco[] = [];
      const bala = new T.SphereGeometry(0.075, 14, 10);
      const cubo = new T.BoxGeometry(0.12, 0.12, 0.12);
      const bola = new T.IcosahedronGeometry(0.1, 1);
      const cores = { bala: material("#2c3040"), fogo: new T.MeshBasicMaterial({ color: "#ffb52e" }), fumaca: new T.MeshBasicMaterial({ color: "#fff7e6" }), madeira };

      function espalhar(onde: Vector3, quantos: number, forca: number, mat: Material, forma: BufferGeometry = bola) {
        for (let i = 0; i < quantos; i++) {
          const malha = new T.Mesh(forma, mat);
          malha.position.copy(onde);
          malha.scale.setScalar(0.6 + Math.random() * 0.9);
          cena.add(malha);
          pedacos.push({ malha, vida: 0.45 + Math.random() * 0.4, velocidade: new T.Vector3((Math.random() - 0.5) * forca, Math.random() * forca * 0.8, (Math.random() - 0.5) * forca) });
        }
      }

      const raio = new T.Raycaster();
      const plano = new T.Plane(new T.Vector3(0, 1, 0), -0.3);
      const mira = new T.Vector3(1.9, 0.3, 0.5);
      const teclas = new Set<string>();
      let recuo = 0;
      let ultimo = 0;
      let quadro = 0;
      let visivel = true;

      function apontar(e: PointerEvent) {
        const r = render.domElement.getBoundingClientRect();
        raio.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
        raio.ray.intersectPlane(plano, mira);
      }

      function atirar(e: PointerEvent) {
        apontar(e);
        caixa!.focus({ preventScroll: true });
        if (performance.now() - ultimo < 260) return;
        ultimo = performance.now();
        const direcao = new T.Vector3(mira.x - tanque.position.x, 0, mira.z - tanque.position.z).normalize();
        torre.rotation.y = Math.atan2(direcao.x, direcao.z) - tanque.rotation.y;
        const boca = tanque.position.clone().addScaledVector(direcao, 0.55).setY(0.6);
        const malha = new T.Mesh(bala, cores.bala);
        malha.position.copy(boca);
        malha.castShadow = true;
        cena.add(malha);
        tiros.push({ malha, vida: 1.6, velocidade: direcao.multiplyScalar(7).setY(-0.55) });
        espalhar(boca, 5, 1.6, cores.fumaca);
        recuo = 1;
      }

      function tecla(e: KeyboardEvent) {
        const k = e.key.toLowerCase();
        if (!(k in TECLAS)) return;
        e.preventDefault();
        if (e.type === "keydown") teclas.add(k);
        else teclas.delete(k);
      }

      let antes = performance.now();
      function ciclo(agora: number) {
        quadro = requestAnimationFrame(ciclo);
        const d = Math.min(0.04, (agora - antes) / 1000);
        antes = agora;
        if (!visivel) return;

        let mx = 0;
        let mz = 0;
        teclas.forEach((k) => { mx += TECLAS[k][0]; mz += TECLAS[k][1]; });
        if (mx || mz) {
          const rumo = Math.atan2(mx, mz);
          const falta = Math.atan2(Math.sin(rumo - tanque.rotation.y), Math.cos(rumo - tanque.rotation.y));
          tanque.rotation.y += falta * Math.min(1, d * 7);
          const novo = tanque.position.clone().add(new T.Vector3(mx, 0, mz).normalize().multiplyScalar(d * 1.9));
          const livre = alvos.every((c) => !c.visible || Math.hypot(c.position.x - novo.x, c.position.z - novo.z) > 0.72);
          if (livre && Math.hypot(novo.x, novo.z) < 2.9) tanque.position.copy(novo);
          tanque.position.y = Math.abs(Math.sin(agora * 0.02)) * 0.015;
        }
        const alvoTorre = Math.atan2(mira.x - tanque.position.x, mira.z - tanque.position.z) - tanque.rotation.y;
        const erro = Math.atan2(Math.sin(alvoTorre - torre.rotation.y), Math.cos(alvoTorre - torre.rotation.y));
        torre.rotation.y += erro * Math.min(1, d * 9);
        recuo = Math.max(0, recuo - d * 5);
        cupula.position.z = cupula.userData.z - recuo * 0.07;
        casco.rotation.x = -recuo * 0.05;

        for (let i = tiros.length - 1; i >= 0; i--) {
          const tiro = tiros[i];
          tiro.vida -= d;
          tiro.malha.position.addScaledVector(tiro.velocidade, d);
          const p = tiro.malha.position;
          const acertou = alvos.find((c) => c.visible && Math.hypot(c.position.x - p.x, c.position.z - p.z) < 0.38 && p.y < 0.75);
          if (acertou) {
            acertou.visible = false;
            espalhar(acertou.position, 14, 4.4, cores.madeira, cubo);
            espalhar(acertou.position, 10, 3, cores.fogo);
            setAcertos(alvos.filter((c) => !c.visible).length);
          } else if (p.y < 0.05) espalhar(p, 5, 1.7, cores.fumaca);
          if (acertou || p.y < 0.05 || tiro.vida < 0) {
            cena.remove(tiro.malha);
            tiros.splice(i, 1);
          }
        }
        for (let i = pedacos.length - 1; i >= 0; i--) {
          const p = pedacos[i];
          p.vida -= d;
          p.velocidade.y -= d * 7;
          p.malha.position.addScaledVector(p.velocidade, d);
          p.malha.position.y = Math.max(0.05, p.malha.position.y);
          p.malha.rotation.x += d * 6;
          if (p.vida < 0.2) p.malha.scale.multiplyScalar(0.86);
          if (p.vida < 0) {
            cena.remove(p.malha);
            pedacos.splice(i, 1);
          }
        }
        render.render(cena, camera);
      }
      cupula.userData.z = cupula.position.z;

      function medir() {
        const l = caixa!.clientWidth;
        const h = caixa!.clientHeight;
        render.setSize(l, h);
        camera.aspect = l / h;
        const longe = Math.max(1, 1.6 / camera.aspect);
        neblina.near = 7 * longe;
        neblina.far = 15 * longe;
        camera.position.set(0, 3.1 * longe, 5.1 * longe);
        camera.lookAt(0, 0.15, -0.35);
        camera.updateProjectionMatrix();
      }
      reiniciar.current = () => {
        alvos.forEach((c) => { c.visible = true; });
        tanque.position.set(0, 0, 0);
        tanque.rotation.y = 0.35;
        setAcertos(0);
      };

      const tamanho = new ResizeObserver(medir);
      const vista = new IntersectionObserver(([i]) => { visivel = i.isIntersecting; });
      const soltar = () => teclas.clear();
      tamanho.observe(caixa);
      vista.observe(caixa);
      render.domElement.addEventListener("pointermove", apontar);
      render.domElement.addEventListener("pointerdown", atirar);
      caixa.addEventListener("keydown", tecla);
      caixa.addEventListener("keyup", tecla);
      caixa.addEventListener("blur", soltar);
      medir();
      setEstado("pronto");
      quadro = requestAnimationFrame(ciclo);

      limpar = () => {
        cancelAnimationFrame(quadro);
        tamanho.disconnect();
        vista.disconnect();
        caixa.removeEventListener("keydown", tecla);
        caixa.removeEventListener("keyup", tecla);
        caixa.removeEventListener("blur", soltar);
        cena.traverse((o) => { if ((o as Mesh).isMesh) (o as Mesh).geometry.dispose(); });
        ambiente.dispose();
        render.dispose();
        render.domElement.remove();
      };
    })().catch(() => vivo && setEstado("erro"));

    return () => {
      vivo = false;
      limpar();
    };
  }, []);

  const fim = acertos === ALVOS.length;
  return (
    <div className="demo-jogo">
      <div className="arena" ref={area} tabIndex={0} role="application" aria-label="Arena do Tanktoons. Use W, A, S e D para dirigir e clique para atirar.">
        {estado !== "pronto" && (
          <div className="espera">
            <img src="/tanque.webp" alt="Tanque verde com estrela do Tanktoons" />
            <p>{estado === "erro" ? "Seu navegador não conseguiu abrir a cena 3D." : "Carregando o tanque…"}</p>
          </div>
        )}
      </div>
      <div className="jogo-rodape">
        <p role="status">{fim ? "Arena limpa. Bom de mira!" : `Caixotes: ${acertos} de ${ALVOS.length}`}</p>
        <p className="so-mouse">W, A, S, D para dirigir, mouse para mirar, clique para atirar</p>
        <p className="so-toque">Toque para mirar e atirar</p>
        <button type="button" className="ligacao" onClick={() => reiniciar.current()}>Reiniciar</button>
      </div>
    </div>
  );
}
