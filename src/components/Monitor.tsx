"use client";

import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CIDADES, CONTORNO_SC, MAPA } from "@/data/mapa";
import { cidade, curva, distanciaKm, pontoNaCurva } from "@/data/rotas";

type Frota = { numero: string; motorista: string; base: string };
type Situacao = "nova" | "vale" | "nao-vale";
type Viagem = { id: number; frota: Frota; de: string; para: string; km: number; hora: string; situacao: Situacao };

const FROTAS: Frota[] = [
  { numero: "014", motorista: "Carlos", base: "Mafra" },
  { numero: "027", motorista: "Renato", base: "Canoinhas" },
  { numero: "031", motorista: "Diego", base: "Rio do Sul" },
];

const INICIAL: Viagem[] = [
  { id: 1, frota: FROTAS[1], de: "Canoinhas", para: "Blumenau", km: distanciaKm(cidade("Canoinhas"), cidade("Blumenau")), hora: "08:12", situacao: "nova" },
];

const agora = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

export function Monitor() {
  const parado = useReducedMotion();
  const [de, setDe] = useState("Mafra");
  const [para, setPara] = useState("Chapecó");
  const [frota, setFrota] = useState(0);
  const [limite, setLimite] = useState(100);
  const [avanco, setAvanco] = useState(0);
  const [rodando, setRodando] = useState(false);
  const [viagens, setViagens] = useState<Viagem[]>(INICIAL);
  const [avisos, setAvisos] = useState<Viagem[]>([]);
  const [recado, setRecado] = useState("Escolha a origem e o destino e registre a viagem.");
  const [arte, setArte] = useState<Viagem | null>(null);
  const animacao = useRef<{ stop: () => void } | null>(null);
  const proximo = useRef(2);

  useEffect(() => () => animacao.current?.stop(), []);

  const a = cidade(de);
  const b = cidade(para);
  const km = distanciaKm(a, b);
  const veiculo = pontoNaCurva(a, b, avanco);

  function mudarRota(troca: () => void) {
    animacao.current?.stop();
    setRodando(false);
    setAvanco(0);
    setArte(null);
    troca();
  }

  function concluir() {
    setRodando(false);
    if (km < limite) {
      setRecado(`${km} km fica abaixo do limite de ${limite} km. Nenhum alerta enviado.`);
      return;
    }
    const nova: Viagem = { id: proximo.current++, frota: FROTAS[frota], de, para, km, hora: agora(), situacao: "nova" };
    setViagens((v) => [nova, ...v].slice(0, 4));
    setAvisos((v) => [nova, ...v].slice(0, 2));
    setRecado(`${km} km passa do limite. O alerta chegou no celular e a viagem entrou no painel.`);
  }

  function registrar() {
    if (de === para) {
      setRecado("Escolha um destino diferente da origem.");
      return;
    }
    animacao.current?.stop();
    setArte(null);
    setRodando(true);
    setRecado("Calculando a distância da viagem…");
    animacao.current = animate(0, 1, {
      duration: parado ? 0 : 1.8,
      ease: "easeInOut",
      onUpdate: setAvanco,
      onComplete: concluir,
    });
  }

  function classificar(v: Viagem, situacao: Situacao) {
    setViagens((lista) => lista.map((x) => (x.id === v.id ? { ...x, situacao } : x)));
    setArte(situacao === "vale" ? v : null);
  }

  function reiniciar() {
    mudarRota(() => {
      setDe("Mafra");
      setPara("Chapecó");
      setFrota(0);
      setLimite(100);
    });
    proximo.current = 2;
    setViagens(INICIAL);
    setAvisos([]);
    setRecado("Escolha a origem e o destino e registre a viagem.");
  }

  const opcoes = CIDADES.map((c) => <option key={c.nome}>{c.nome}</option>);

  return (
    <section className="monitor" id="monitor">
      <div className="faixa">
        <header className="cabeca">
          <h2>Monitor de viagens</h2>
          <div>
            <p>
              Numa empresa de guincho, um caminhão que faz uma viagem longa pode voltar com carga. Antes, alguém
              conferia as viagens uma a uma. Agora uma extensão de navegador acompanha o sistema, avisa no celular e
              organiza tudo num painel.
            </p>
            <p className="resultado"><strong>De 15 para 5 minutos</strong> na mesma tarefa. Já está em uso.</p>
          </div>
        </header>

        <div className="demo">
          <div className="quadro mapa-quadro">
            <svg viewBox={`0 0 ${MAPA.largura} ${MAPA.altura}`} role="img" aria-label={`Rota de ${de} até ${para}, cerca de ${km} km`}>
              <path className="contorno" d={CONTORNO_SC} />
              <path className="guia" d={curva(a, b)} />
              <path className="percurso" d={curva(a, b)} pathLength={1} strokeDasharray={`${avanco} 1`} />
              {arte && arte.para !== arte.frota.base && (
                <path className="volta" d={curva(cidade(arte.para), cidade(arte.frota.base))} />
              )}
              {CIDADES.map((c) => {
                const ativa = c.nome === de || c.nome === para;
                const esquerda = c.x > 780;
                const embaixo = ativa && c.y > Math.min(a.y, b.y);
                return (
                  <g key={c.nome} className={ativa ? "cidade ativa" : "cidade"}>
                    <circle cx={c.x} cy={c.y} r={ativa ? 11 : 6} />
                    {ativa && (
                      <text x={c.x + (esquerda ? -18 : 18)} y={embaixo ? c.y + 44 : c.y - 18} textAnchor={esquerda ? "end" : "start"}>{c.nome}</text>
                    )}
                  </g>
                );
              })}
              {avanco > 0 && <circle className="veiculo" cx={veiculo.x} cy={veiculo.y} r={16} />}
            </svg>
            <p className="km"><strong>{Math.round(km * (avanco || 1))}</strong> km aproximados</p>
          </div>

          <form className="quadro controles" onSubmit={(e) => { e.preventDefault(); registrar(); }}>
            <label>Origem<select id="origem" value={de} onChange={(e) => mudarRota(() => setDe(e.target.value))}>{opcoes}</select></label>
            <label>Destino<select id="destino" value={para} onChange={(e) => mudarRota(() => setPara(e.target.value))}>{opcoes}</select></label>
            <label>Frota
              <select id="frota" value={frota} onChange={(e) => setFrota(Number(e.target.value))}>
                {FROTAS.map((f, i) => <option key={f.numero} value={i}>{f.numero}, {f.motorista} (base {f.base})</option>)}
              </select>
            </label>
            <label>Avisar a partir de {limite} km
              <input id="limite" type="range" min={50} max={400} step={10} value={limite} onChange={(e) => setLimite(Number(e.target.value))} />
            </label>
            <button className="botao claro" disabled={rodando}>{rodando ? "Calculando…" : "Registrar viagem"}</button>
            <p className="recado" role="status">{recado}</p>
          </form>

          <div className="celular" aria-label="Celular com os alertas">
            <div className="tela">
              <p className="relogio">{avisos[0]?.hora ?? INICIAL[0].hora}</p>
              <div className="pilha">
                <AnimatePresence initial={false}>
                  {avisos.map((v) => (
                    <motion.div
                      key={v.id}
                      layout={!parado}
                      className="aviso"
                      initial={parado ? false : { y: -60, opacity: 0, scale: 0.92 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    >
                      <b>Viagem longa: {v.km} km</b>
                      <span>{v.de} até {v.para}</span>
                      <span>Frota {v.frota.numero}, {v.frota.motorista}</span>
                      <span>Retorno para {v.frota.base}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {avisos.length === 0 && <p className="vazio">Os alertas aparecem aqui quando a viagem passa do limite.</p>}
              </div>
            </div>
          </div>

          <div className="quadro painel">
            <div className="painel-topo">
              <h3>Viagens para classificar</h3>
              <button type="button" className="botao pequeno" onClick={reiniciar}>Reiniciar</button>
            </div>
            <ul>
              {viagens.map((v) => (
                <li key={v.id}>
                  <div>
                    <b>{v.de} até {v.para}</b>
                    <span>{v.km} km, frota {v.frota.numero}, {v.hora}</span>
                  </div>
                  <div className="escolha" role="group" aria-label={`Classificar ${v.de} até ${v.para}`}>
                    <button type="button" aria-pressed={v.situacao === "vale"} onClick={() => classificar(v, "vale")}>Vale arte</button>
                    <button type="button" aria-pressed={v.situacao === "nao-vale"} onClick={() => classificar(v, "nao-vale")}>Não vale</button>
                  </div>
                </li>
              ))}
            </ul>
            <AnimatePresence>
              {arte && (
                <motion.div
                  className="arte"
                  initial={parado ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  <div>
                    {arte.para === arte.frota.base
                      ? <p>O destino já é a base da frota, então não há retorno para divulgar.</p>
                      : <><span>Retorno disponível</span><strong>{arte.para} até {arte.frota.base}</strong><span>Vaga no guincho, chame a central</span></>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="nota">
          Demonstração com motoristas, frotas e viagens inventados. Distância estimada em linha reta mais 30%; o sistema
          real calcula por estrada. Feito com JavaScript, HTML, CSS, SQL e Supabase.
        </p>
      </div>
    </section>
  );
}
