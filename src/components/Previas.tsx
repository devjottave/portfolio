import { CONTORNO_SC, MAPA } from "@/data/mapa";
import { cidade, curva } from "@/data/rotas";

export function PreviaMonitor() {
  const a = cidade("Mafra");
  const b = cidade("Chapecó");
  const rota = curva(a, b);
  return (
    <span className="pv-monitor">
      <svg viewBox={`0 0 ${MAPA.largura} ${MAPA.altura}`}>
        <path className="contorno" d={CONTORNO_SC} />
        <path className="guia" d={rota} />
        <path className="traco" d={rota} pathLength={1} />
        <circle cx={a.x} cy={a.y} r="12" fill="#fff" />
        <circle cx={b.x} cy={b.y} r="12" fill="#fff" />
      </svg>
      <span className="pv-aviso">Viagem longa: 390 km<span>Mafra até Chapecó</span></span>
      <span className="pv-tempo">
        <span>Antes<i>15 minutos</i></span>
        <span className="agora">Agora<i>5 minutos</i></span>
      </span>
    </span>
  );
}

export function PreviaGestao() {
  return (
    <span className="pv-gestao">
      <span>Mesa</span><span>Cozinha</span><span>Caixa</span>
      <span className="pv-comanda">Mesa 12<br />2 tilápias</span>
      <span className="pv-comanda segunda">Mesa 7<br />3 sucos</span>
    </span>
  );
}

export function PreviaStudio() {
  return (
    <span className="pv-studio">
      <span>Comandos Git que salvam seu dia</span>
      <span>Menos media query no CSS</span>
      <span>Atalhos do editor</span>
    </span>
  );
}

export function PreviaJogo() {
  return <span className="pv-jogo"><img src="/tanque.webp" alt="" loading="lazy" /></span>;
}
