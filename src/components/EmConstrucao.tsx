export function Hub() {
  return (
    <section className="hub" id="hub">
      <div className="faixa dupla">
        <div>
          <p className="selo">Em desenvolvimento</p>
          <h2>Gestão para restaurante e pesqueiro</h2>
          <p>
            O cliente aponta a câmera para a plaquinha da mesa, escolhe no cardápio e o pedido vai direto para quem
            prepara. O sistema também cuida de caixa, estoque, clientes e importação dos dados do programa antigo.
          </p>
          <p>
            Os requisitos vêm de visitas ao local, acompanhando a equipe. As próximas versões são um aplicativo
            instalável para os garçons e um programa de computador para o caixa, que funciona sem internet.
          </p>
          <p className="nota">Feito com TypeScript, React, Next.js, SQL e Supabase.</p>
        </div>
        <div className="pedido" role="img" aria-label="Exemplo de pedido da mesa 12 dividido entre cozinha e bar">
          <div className="comanda">
            <b>Mesa 12, deck</b>
            <span>2 porções de tilápia</span>
            <span>1 batata frita</span>
            <span>3 sucos de laranja</span>
          </div>
          <div className="destinos">
            <div><b>Cozinha</b><span>2 porções de tilápia</span><span>1 batata frita</span></div>
            <div><b>Bar</b><span>3 sucos de laranja</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Tanques() {
  return (
    <section className="tanques" id="jogo">
      <div className="faixa dupla">
        <svg viewBox="0 0 520 360" role="img" aria-label="Ilustração de um tanque inflável verde numa ilha">
          <ellipse cx="260" cy="318" rx="235" ry="34" fill="#e9c46a" />
          <ellipse cx="260" cy="308" rx="215" ry="28" fill="#7cb342" />
          <g className="flutua">
            <rect x="300" y="112" width="178" height="38" rx="19" fill="#3f7d36" />
            <rect x="452" y="104" width="34" height="54" rx="17" fill="#2f6329" />
            <path d="M170 172c0-62 44-92 96-92s92 34 92 92z" fill="#56a047" />
            <path d="M204 128c10-22 30-32 52-33" stroke="#a5d99a" strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="m268 106 9 19 21 3-15 14 4 21-19-10-19 10 4-21-15-14 21-3z" fill="#fff" />
            <rect x="92" y="160" width="336" height="82" rx="41" fill="#56a047" />
            <path d="M130 184h120" stroke="#a5d99a" strokeWidth="11" strokeLinecap="round" />
            <rect x="72" y="222" width="376" height="82" rx="41" fill="#2f4a2c" />
            {[118, 190, 262, 334, 402].map((x) => (
              <g key={x}><circle cx={x} cy="263" r="27" fill="#56a047" /><circle cx={x - 7} cy="255" r="7" fill="#a5d99a" /></g>
            ))}
          </g>
        </svg>
        <div>
          <p className="selo">Em construção</p>
          <h2>Balloon Tanks</h2>
          <p>
            Um jogo de tanques infláveis numa ilha. Já dá para dirigir, pular, mirar e enfrentar um adversário
            controlado pelo computador. O modo online entre jogadores vem depois.
          </p>
          <p className="nota">Feito com C# e Unity 6. O vídeo do jogo entra aqui quando ele estiver pronto.</p>
        </div>
      </div>
    </section>
  );
}
