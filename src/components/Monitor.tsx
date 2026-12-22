"use client";

import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CIDADES } from "@/data/cidades";
import { horaAtual } from "@/data/formato";
import { cidade, distanciaKm } from "@/data/rotas";
import { Icone } from "./Icones";
import { usePreferencias } from "./Preferencias";

type Frota = { numero: string; base: string };
type Recado = "ajuda" | "igual" | "calculo" | "abaixo" | "passou";
type Viagem = { id: number; frota: Frota; de: string; para: string; km: number; hora: string; vale?: boolean };

const FROTAS: Frota[] = [
  { numero: "014", base: "Mafra" },
  { numero: "027", base: "Canoinhas" },
  { numero: "031", base: "Rio do Sul" },
];
const LIMITE_INICIAL = 100;
const EXEMPLO: Viagem[] = [
  { id: -1, frota: FROTAS[1], de: "Mafra", para: "Chapecó", km: distanciaKm(cidade("Mafra"), cidade("Chapecó")), hora: "14:32" },
  { id: -2, frota: FROTAS[0], de: "Joinville", para: "Lages", km: distanciaKm(cidade("Joinville"), cidade("Lages")), hora: "13:05", vale: true },
];

export function Monitor({ exemplo = false }: { exemplo?: boolean }) {
  const parado = useReducedMotion();
  const { t } = usePreferencias();
  const m = t.monitor;
  const [de, setDe] = useState("Mafra");
  const [para, setPara] = useState("Chapecó");
  const [frota, setFrota] = useState(1);
  const [limite, setLimite] = useState(LIMITE_INICIAL);
  const [avanco, setAvanco] = useState(exemplo ? 1 : 0);
  const [rodando, setRodando] = useState(false);
  const [viagens, setViagens] = useState<Viagem[]>(exemplo ? EXEMPLO : []);
  const [recado, setRecado] = useState<Recado>(exemplo ? "passou" : "ajuda");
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
    setRecado("ajuda");
    mudar();
  }

  function registrar() {
    if (de === para) return setRecado("igual");
    animacao.current?.stop();
    setRodando(true);
    setRecado("calculo");
    animacao.current = animate(0, 1, {
      duration: parado ? 0 : 1.8,
      ease: "easeInOut",
      onUpdate: setAvanco,
      onComplete: () => {
        setRodando(false);
        if (km < limite) return setRecado("abaixo");
        const nova = { id: proximo.current++, frota: FROTAS[frota], de, para, km, hora: horaAtual() };
        setViagens((v) => [nova, ...v].slice(0, 3));
        setRecado("passou");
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
          <label>{m.origem}<select value={de} onChange={(e) => trocar(() => setDe(e.target.value))}>{opcoes}</select></label>
          <label>{m.destino}<select value={para} onChange={(e) => trocar(() => setPara(e.target.value))}>{opcoes}</select></label>
          <label>{m.frotaBase}
            <select value={frota} onChange={(e) => setFrota(Number(e.target.value))}>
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
          <label>{m.avisar} {limite} km
            <input type="range" min={50} max={400} step={10} value={limite} onChange={(e) => trocar(() => setLimite(Number(e.target.value)))} />
          </label>
          <button className="botao cor" disabled={rodando}>{rodando ? m.calculando : m.registrar}</button>
        </div>
        <p className="recado" role="status">{m.recados[recado]}</p>
      </form>

      <div className="folha alertas">
        <div className="lista-topo">
          <h3>{m.alertas}</h3>
          <button type="button" className="ligacao" onClick={reiniciar}>{t.comum.reiniciar}</button>
        </div>
        {viagens.length === 0 && <div className="vazio"><span className="selo-icone"><Icone nome="sino" /></span><p>{m.vazio}</p></div>}
        <AnimatePresence initial={false}>
          {viagens.map((v) => (
            <motion.article key={v.id} layout={!parado} className="cartao" initial={parado ? false : { y: -26, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>
              <div className="cartao-topo"><span className="selo-icone"><Icone nome="sino" /></span><div><b>{v.de} {t.comum.ate} {v.para}</b><span>{v.km} km, {t.comum.frota} {v.frota.numero}, {v.hora}</span></div></div>
              {v.vale === undefined ? (
                <div className="escolha">
                  <button type="button" onClick={() => classificar(v.id, true)}>{m.divulgar}</button>
                  <button type="button" onClick={() => classificar(v.id, false)}>{m.ignorar}</button>
                </div>
              ) : (
                <p className="etiqueta">{!v.vale ? m.ignorada : v.para === v.frota.base ? m.naBase : `${m.livre} ${v.frota.base}`}</p>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
