"use client";

import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CIDADES } from "@/data/cidades";
import { horaAtual } from "@/data/formato";
import { cidade, distanciaKm } from "@/data/rotas";
import { Icone } from "./Icones";

type Frota = { numero: string; base: string };
type Viagem = { id: number; frota: Frota; de: string; para: string; km: number; hora: string; vale?: boolean };

const FROTAS: Frota[] = [
  { numero: "014", base: "Mafra" },
  { numero: "027", base: "Canoinhas" },
  { numero: "031", base: "Rio do Sul" },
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

  const km = distanciaKm(cidade(de), cidade(para));
  const longa = km >= limite;
  const marca = km ? Math.min(100, (limite / km) * 100) : 100;

  function trocar(mudar: () => void) {
    animacao.current?.stop();
    setRodando(false);
    setAvanco(0);
    setRecado(AJUDA);
    mudar();
  }

  function registrar() {
    if (de === para) return setRecado("Escolha um destino diferente da origem.");
    animacao.current?.stop();
    setRodando(true);
    setRecado("Calculando a distância…");
    animacao.current = animate(0, 1, {
      duration: parado ? 0 : 1.8,
      ease: "easeInOut",
      onUpdate: setAvanco,
      onComplete: () => {
        setRodando(false);
        if (km < limite) return setRecado("Abaixo do limite. Nenhum alerta enviado.");
        const nova = { id: proximo.current++, frota: FROTAS[frota], de, para, km, hora: horaAtual() };
        setViagens((v) => [nova, ...v].slice(0, 3));
        setRecado("Passou do limite. Alerta enviado.");
      },
    });
  }

  function reiniciar() {
    trocar(() => { setDe("Mafra"); setPara("Chapecó"); setFrota(1); setLimite(LIMITE_INICIAL); });
    setViagens([]);
  }

  const classificar = (id: number, vale: boolean) => setViagens((l) => l.map((v) => (v.id === id ? { ...v, vale } : v)));
  const opcoes = CIDADES.map((c) => <option key={c.nome}>{c.nome}</option>);

  return (
    <div className="demo demo-monitor">
      <form className="folha viagem" onSubmit={(e) => { e.preventDefault(); registrar(); }}>
        <div className="campos">
          <label>Origem<select id="origem" value={de} onChange={(e) => trocar(() => setDe(e.target.value))}>{opcoes}</select></label>
          <label>Destino<select id="destino" value={para} onChange={(e) => trocar(() => setPara(e.target.value))}>{opcoes}</select></label>
          <label>Frota e base
            <select id="frota" value={frota} onChange={(e) => setFrota(Number(e.target.value))}>
              {FROTAS.map((f, i) => <option key={f.numero} value={i}>{f.numero}, {f.base}</option>)}
            </select>
          </label>
        </div>

        <div className="percurso">
          <p className="km"><strong>{Math.round(km * (avanco || 1))}</strong> km</p>
          <div className={longa && avanco * 100 >= marca ? "pista passou" : "pista"}>
            <span className="feito" style={{ width: `${avanco * 100}%` }} />
            {longa && de !== para && <span className={marca > 82 ? "limite fim" : "limite"} style={{ left: `${marca}%` }}><em>{limite} km</em></span>}
            <span className="veiculo" style={{ left: `${avanco * 100}%` }}><Icone nome="caminhao" /></span>
          </div>
          <p className="pontas"><b>{de}</b><b>{para}</b></p>
        </div>

        <div className="acao">
          <label>Avisar a partir de {limite} km
            <input id="limite" type="range" min={50} max={400} step={10} value={limite} onChange={(e) => trocar(() => setLimite(Number(e.target.value)))} />
          </label>
          <button className="botao cor" disabled={rodando}>{rodando ? "Calculando…" : "Registrar viagem"}</button>
        </div>
        <p className="recado" role="status">{recado}</p>
      </form>

      <div className="folha alertas">
        <div className="lista-topo">
          <h3>Alertas</h3>
          <button type="button" className="ligacao" onClick={reiniciar}>Reiniciar</button>
        </div>
        {viagens.length === 0 && <div className="vazio"><span className="selo-icone"><Icone nome="sino" /></span><p>O alerta chega aqui quando a viagem passa do limite.</p></div>}
        <AnimatePresence initial={false}>
          {viagens.map((v) => (
            <motion.article key={v.id} layout={!parado} className="cartao" initial={parado ? false : { y: -26, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>
              <div className="cartao-topo"><span className="selo-icone"><Icone nome="sino" /></span><div><b>{v.de} até {v.para}</b><span>{v.km} km, frota {v.frota.numero}, {v.hora}</span></div></div>
              {v.vale === undefined ? (
                <div className="escolha">
                  <button type="button" onClick={() => classificar(v.id, true)}>Divulgar retorno</button>
                  <button type="button" onClick={() => classificar(v.id, false)}>Ignorar</button>
                </div>
              ) : (
                <p className="etiqueta">{!v.vale ? "Ignorada" : v.para === v.frota.base ? "Já terminou na base" : `Retorno livre para ${v.frota.base}`}</p>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
