import type { CSSProperties } from "react";
import { CIDADES, CONTORNO_SC, MAPA } from "@/data/mapa";
import { cidade, curva } from "@/data/rotas";

const ROTAS = [
  ["Mafra", "Florianópolis"],
  ["Mafra", "Chapecó"],
  ["Mafra", "Lages"],
  ["Mafra", "Joinville"],
  ["Lages", "Criciúma"],
  ["Chapecó", "São Miguel do Oeste"],
] as const;

const ordem = (n: number) => ({ "--i": n }) as CSSProperties;

export function Abertura() {
  const mafra = cidade("Mafra");
  return (
    <section className="abertura" id="inicio">
      <svg className="abertura-mapa" viewBox={`0 0 ${MAPA.largura} ${MAPA.altura}`} aria-hidden="true">
        <path className="contorno" d={CONTORNO_SC} />
        {ROTAS.map(([de, para], i) => (
          <path key={para} className="rota-inicial" pathLength={1} d={curva(cidade(de), cidade(para))} style={ordem(i)} />
        ))}
        {CIDADES.map((c) => (
          <circle key={c.nome} cx={c.x} cy={c.y} r={c.nome === "Mafra" ? 11 : 6} />
        ))}
        <circle className="pulso" cx={mafra.x} cy={mafra.y} r={11} />
        <text x={mafra.x + 22} y={mafra.y - 14}>Mafra</text>
      </svg>
      <div className="abertura-texto">
        <h1 aria-label="João Victor">
          {["João", "Victor"].map((palavra, p) => (
            <span className="palavra" key={palavra} aria-hidden="true">
              {[...palavra].map((letra, i) => (
                <span className="letra" key={i} style={ordem(p * 4 + i)}>{letra}</span>
              ))}
            </span>
          ))}
        </h1>
        <p className="frase">
          Crio sistemas internos e automações para quem perde tempo com tarefa repetida. Estudo Análise e
          Desenvolvimento de Sistemas na PUCPR e trabalho na operação, onde esses problemas aparecem.
        </p>
        <div className="botoes">
          <a className="botao cheio" href="#monitor">Testar um projeto</a>
          <a className="botao" href="#contato">Falar comigo</a>
        </div>
      </div>
    </section>
  );
}
