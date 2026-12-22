import { Inicio } from "@/components/Inicio";
import { Topo } from "@/components/Topo";
import { Trajetoria } from "@/components/Trajetoria";

const CONHECIMENTOS = [
  ["Desenvolvimento", "TypeScript, JavaScript, HTML, CSS, C#, React e Next.js"],
  ["Dados", "SQL e Supabase"],
  ["Automação", "Extensões de navegador, monitoramento e alertas"],
  ["Design", "Photoshop, Illustrator e After Effects"],
];

export default function Pagina() {
  return (
    <>
      <a className="pular" href="#projetos">Pular para os projetos</a>
      <Topo />
      <main>
        <Inicio />
        <section className="sobre" id="sobre">
          <div className="faixa dupla">
            <div className="fixo surgir">
              <h2>Conheço a rotina de quem usa</h2>
              <p>
                Sou de Mafra, Santa Catarina. Antes de programar, passei por chão de fábrica, balcão, estoque e
                escritório. Por isso começo cada projeto olhando o trabalho acontecer, e não pela tela.
              </p>
              <dl className="conhecimentos">
                {CONHECIMENTOS.map(([nome, itens]) => (
                  <div key={nome}><dt>{nome}</dt><dd>{itens}</dd></div>
                ))}
              </dl>
            </div>
            <Trajetoria />
          </div>
        </section>
      </main>
      <footer className="contato" id="contato">
        <div className="faixa surgir">
          <h2>Tem uma rotina tomando tempo demais?</h2>
          <p>Procuro uma vaga em TI e também aceito projetos de sites e sistemas.</p>
          <div className="botoes">
            <a className="botao claro" href="mailto:joao_vp_rodrigues@outlook.com">Enviar e-mail</a>
            <a className="botao" href="https://www.linkedin.com/in/devjotta" rel="me noreferrer">LinkedIn</a>
            <a className="botao" href="https://github.com/devjottave" rel="me noreferrer">GitHub</a>
          </div>
          <p className="endereco">joao_vp_rodrigues@outlook.com</p>
        </div>
      </footer>
    </>
  );
}
