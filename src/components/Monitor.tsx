"use client";

import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { horaAtual } from "@/data/formato";
import { CIDADES, CONTORNO_SC, MAPA } from "@/data/mapa";
import { cidade, curva, distanciaKm, pontoNaCurva } from "@/data/rotas";

type Frota = { numero: string; motorista: string; base: string };
type Viagem = { id: number; frota: Frota; de: string; para: string; km: number; hora: string; vale?: boolean };

const FROTAS: Frota[] = [
  { numero: "014", motorista: "Carlos", base: "Mafra" },
  { numero: "027", motorista: "Renato", base: "Canoinhas" },
  { numero: "031", motorista: "Diego", base: "Rio do Sul" },
];
const LIMITE_INICIAL = 100;
const AJUDA = "Escolha a rota e registre a viagem.";

export function Monitor() {
  const parado = useReducedMotion();
  const [de, setDe] = useState("Mafra");
  const [para, setPara] = useState("Chapecó");
  const [frota, setFrota] = useState(1);
  const [limite, setLimite] = useState(LIMITE_INICIAL);
  const [avanco, setAvanco] = useState(0);
  const [rodando, setRodando] = useState(false);
  const [viagens, setViagens] = useState<Viagem[]>([]);
  const [recado, setRecado] = useState(AJUDA);
  const animacao = useRef<{ stop: () => void } | null>(null);
  const proximo = useRef(1);

  useEffect(() => () => animacao.current?.stop(), []);

  const a = cidade(de);
  const b = cidade(para);
  const km = distanciaKm(a, b);
  const veiculo = pontoNaCurva(a, b, avanco);
  const atual = viagens[0];
  const mostraVolta = atual?.vale && atual.de === de && atual.para === para && atual.para !== atual.frota.base;

  function trocar(mudar: () => void) {
    animacao.current?.stop();
    setRodando(false);
    setAvanco(0);
    mudar();
  }

  function registrar() {
    if (de === para) return setRecado("Escolha um destino diferente da origem.");
    animacao.current?.stop();
    setRodando(true);
    setRecado("Calculando a distância…");
    animacao.current = animate(0, 1, {
      duration: parado ? 0 : 1.6,
      ease: "easeInOut",
      onUpdate: setAvanco,
      onComplete: () => {
        setRodando(false);
        if (km < limite) return setRecado(`${km} km, abaixo do limite. Nenhum alerta enviado.`);
        const nova = { id: proximo.current++, frota: FROTAS[frota], de, para, km, hora: horaAtual() };
        setViagens((v) => [nova, ...v].slice(0, 3));
        setRecado(`${km} km, acima do limite. Alerta enviado.`);
      },
    });
  }

  function reiniciar() {
    trocar(() => { setDe("Mafra"); setPara("Chapecó"); setFrota(1); setLimite(LIMITE_INICIAL); });
    setViagens([]);
    setRecado(AJUDA);
  }

  const classificar = (id: number, vale: boolean) => setViagens((l) => l.map((v) => (v.id === id ? { ...v, vale } : v)));
  const opcoes = CIDADES.map((c) => <option key={c.nome}>{c.nome}</option>);

  return (
    <div className="demo demo-monitor">
      <form className="folha" onSubmit={(e) => { e.preventDefault(); registrar(); }}>
        <label>Origem<select id="origem" value={de} onChange={(e) => trocar(() => setDe(e.target.value))}>{opcoes}</select></label>
        <label>Destino<select id="destino" value={para} onChange={(e) => trocar(() => setPara(e.target.value))}>{opcoes}</select></label>
        <label>Frota e base
          <select id="frota" value={frota} onChange={(e) => setFrota(Number(e.target.value))}>
            {FROTAS.map((f, i) => <option key={f.numero} value={i}>{f.numero}, {f.base}</option>)}
          </select>
        </label>
        <label>Avisar a partir de {limite} km
          <input id="limite" type="range" min={50} max={400} step={10} value={limite} onChange={(e) => setLimite(Number(e.target.value))} />
        </label>
        <button className="botao cheio" disabled={rodando}>{rodando ? "Calculando…" : "Registrar viagem"}</button>
        <p className="recado" role="status">{recado}</p>
      </form>

      <div className="folha mapa">
        <svg viewBox={`0 0 ${MAPA.largura} ${MAPA.altura}`} role="img" aria-label={`Rota de ${de} até ${para}, cerca de ${km} km`}>
          <path className="contorno" d={CONTORNO_SC} />
          <path className="guia" d={curva(a, b)} />
          <path className="percurso" d={curva(a, b)} pathLength={1} strokeDasharray={`${avanco} 1`} />
          {mostraVolta && <path className="volta" d={curva(b, cidade(atual.frota.base))} />}
          {CIDADES.map((c) => {
            const ativa = c.nome === de || c.nome === para || (mostraVolta && c.nome === atual.frota.base);
            const esquerda = c.x > 780;
            const embaixo = c.y > Math.min(a.y, b.y);
            return (
              <g key={c.nome} className={ativa ? "cidade ativa" : "cidade"}>
                <circle cx={c.x} cy={c.y} r={ativa ? 11 : 6} />
                {ativa && <text x={c.x + (esquerda ? -16 : 16)} y={embaixo ? c.y + 42 : c.y - 18} textAnchor={esquerda ? "end" : "start"}>{c.nome}</text>}
              </g>
            );
          })}
          {avanco > 0 && <circle className="veiculo" cx={veiculo.x} cy={veiculo.y} r={16} />}
        </svg>
        <p className="km"><strong>{Math.round(km * (avanco || 1))} km</strong> estimados</p>
      </div>

      <div className="folha lista">
        <div className="lista-topo">
          <h4>Alertas</h4>
          <button type="button" className="ligacao" onClick={reiniciar}>Reiniciar</button>
        </div>
        {viagens.length === 0 && <p className="vazio">Quando a viagem passar do limite, o alerta chega aqui.</p>}
        <AnimatePresence initial={false}>
          {viagens.map((v) => (
            <motion.article
              key={v.id}
              layout={!parado}
              initial={parado ? false : { x: 60, opacity: 0, rotate: 4 }}
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="cartao"
            >
              <b>{v.de} até {v.para}</b>
              <span>{v.km} km, frota {v.frota.numero}, {v.hora}</span>
              {v.vale === undefined ? (
                <div className="escolha">
                  <button type="button" onClick={() => classificar(v.id, true)}>Divulgar retorno</button>
                  <button type="button" onClick={() => classificar(v.id, false)}>Ignorar</button>
                </div>
              ) : (
                <span className="carimbo">
                  {!v.vale ? "Ignorada" : v.para === v.frota.base ? "Já terminou na base" : `Retorno livre para ${v.frota.base}`}
                </span>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
