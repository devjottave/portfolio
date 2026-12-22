import { Icone } from "./Icones";

export function VitrineMonitor() {
  return (
    <div className="vitrine v-monitor">
      <div className="v-cartao v-rota">
        <span className="v-linha"><b>Mafra</b><b>Chapecó</b></span>
        <span className="trilho"><i /><span><Icone nome="caminhao" /></span></span>
        <span className="v-linha"><span>Frota 027</span><strong>390 km</strong></span>
      </div>
      <div className="v-cartao v-aviso"><span className="selo-icone"><Icone nome="sino" /></span><span><b>Viagem longa</b>Passou do limite de 100 km</span></div>
      <div className="v-cartao v-aviso dois"><span className="selo-icone"><Icone nome="volta" /></span><span><b>Retorno livre</b>De Chapecó para Canoinhas</span></div>
    </div>
  );
}

export function VitrineGestao() {
  return (
    <div className="vitrine v-gestao">
      <div className="v-cartao v-celular">
        <b>Mesa 12</b>
        <span className="v-item"><span className="selo-icone"><Icone nome="peixe" /></span>Tilápia<em>2</em></span>
        <span className="v-item"><span className="selo-icone"><Icone nome="batata" /></span>Batata<em>1</em></span>
        <span className="v-item"><span className="selo-icone"><Icone nome="suco" /></span>Suco<em>3</em></span>
        <span className="v-botao">Enviar pedido</span>
      </div>
      <div className="v-destinos">
        <div className="v-cartao"><b>Cozinha</b>2 tilápias, 1 batata</div>
        <div className="v-cartao"><b>Bar</b>3 sucos</div>
        <div className="v-cartao v-total">Conta da mesa<strong>R$ 202,40</strong></div>
      </div>
    </div>
  );
}

export function VitrineStudio() {
  return (
    <div className="vitrine v-studio">
      <div className="v-post p3" /><div className="v-post p2" />
      <div className="v-post p1"><strong>Comandos Git que salvam seu dia</strong><span><Icone nome="coracao" />Terça, às 18h</span></div>
    </div>
  );
}

export function VitrineJogo() {
  return <div className="vitrine v-jogo"><img src="/tanque.webp" alt="" loading="lazy" /></div>;
}
