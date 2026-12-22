import { Abertura } from "@/components/Abertura";
import { Hub, Tanques } from "@/components/EmConstrucao";
import { Monitor } from "@/components/Monitor";
import { Trecho } from "@/components/Trecho";

const CONHECIMENTOS = [
  ["Desenvolvimento", "TypeScript, JavaScript, HTML, CSS, C#, React e Next.js"],
  ["Dados", "SQL e Supabase"],
  ["Automação", "Extensões de navegador, monitoramento e alertas"],
  ["Design", "Photoshop, Illustrator e After Effects"],
];

export default function Pagina() {
  return (
    <>
      <a className="pular" href="#monitor">Pular para os projetos</a>
      <header className="topo">
        <a href="#inicio" className="marca">devjotta</a>
        <nav aria-label="Seções">
          <a href="#monitor">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>
      <main>
        <Abertura />
        <Trecho de="Início" para="Monitor de viagens" />
        <Monitor />
        <Trecho de="Monitor de viagens" para="Sistema de gestão" espelhado />
        <Hub />
        <Trecho de="Sistema de gestão" para="Jogo" />
        <Tanques />
        <Trecho de="Jogo" para="Sobre mim" espelhado />
        <section className="sobre" id="sobre">
          <div className="faixa dupla">
            <div>
              <h2>Aprendo no problema real</h2>
              <p>
                Sou de Mafra, Santa Catarina. Curso Análise e Desenvolvimento de Sistemas na PUCPR, com formatura
                prevista para o primeiro semestre de 2027.
              </p>
              <p>
                Já passei por indústria, serviço público, supermercado e estoque. Hoje trabalho na operação de uma
                empresa de guincho, falando com clientes e seguradoras e planejando rotas. Conhecer a rotina de quem usa
                me ajuda a criar sistemas que resolvem.
              </p>
            </div>
            <dl>
              {CONHECIMENTOS.map(([nome, itens]) => (
                <div key={nome}><dt>{nome}</dt><dd>{itens}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <footer className="contato" id="contato">
        <div className="faixa">
          <h2>Vamos conversar?</h2>
          <p>Procuro uma vaga em TI e também estou aberto a projetos de sites e sistemas.</p>
          <ul>
            <li><a href="mailto:joao_vp_rodrigues@outlook.com">joao_vp_rodrigues@outlook.com</a></li>
            <li><a href="https://www.linkedin.com/in/devjotta" rel="me noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/devjottave" rel="me noreferrer">GitHub</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
