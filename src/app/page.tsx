import { Abertura } from "@/components/Abertura";
import { Brilho } from "@/components/Brilho";
import { Letreiro } from "@/components/Letreiro";
import { Projetos } from "@/components/Projetos";
import { Topo } from "@/components/Topo";

const CONHECIMENTOS = [
  { nome: "Desenvolvimento", itens: ["TypeScript", "JavaScript", "React", "Next.js", "HTML e CSS", "C#", "Three.js"] },
  { nome: "Dados e automação", itens: ["SQL", "Supabase", "Extensões de navegador", "Alertas automáticos"] },
  { nome: "Design", itens: ["Photoshop", "Illustrator", "After Effects"] },
];

const CAMINHO = [
  { ano: "Desde 2026", titulo: "Operação", texto: "Rotas e atendimentos numa empresa de guincho, onde o monitor de viagens nasceu." },
  { ano: "2024 a 2026", titulo: "Estoque", texto: "Recebimento, separação e expedição de mercadorias." },
  { ano: "2023 a 2024", titulo: "Supermercado", texto: "Caixa e reposição, com atendimento ao público." },
  { ano: "2021 a 2023", titulo: "Indústria e serviço público", texto: "Aprendiz de inspeção de qualidade e estágio administrativo." },
];

export default function Pagina() {
  return (
    <>
      <a className="pular" href="#projetos">Pular para os projetos</a>
      <Brilho />
      <Topo />
      <main>
        <Abertura />
        <Projetos />
        <section className="sobre" id="sobre">
          <div className="faixa">
            <header className="cabeca surgir">
              <h2>Entendo a rotina antes de programar</h2>
              <p>
                Sou de Mafra, Santa Catarina, e curso Análise e Desenvolvimento de Sistemas na PUCPR, com formatura
                prevista para o primeiro semestre de 2027.
              </p>
            </header>
            <div className="sobre-grade">
              <div className="vidro bloco surgir">
                <h3>Por onde passei</h3>
                <ol>
                  {CAMINHO.map((c) => (
                    <li key={c.titulo}><span>{c.ano}</span><div><b>{c.titulo}</b><p>{c.texto}</p></div></li>
                  ))}
                </ol>
              </div>
              <div className="vidro bloco surgir">
                <h3>Com o que trabalho</h3>
                {CONHECIMENTOS.map((c) => (
                  <div className="grupo" key={c.nome}>
                    <p>{c.nome}</p>
                    <ul>{c.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="contato" id="contato">
        <div className="luzes" aria-hidden="true"><i /><i /><i /></div>
        <div className="faixa">
          <h2>Vamos conversar?</h2>
          <p>Procuro uma vaga em TI e também aceito projetos de sites e sistemas.</p>
          <div className="botoes">
            <a className="botao claro" href="mailto:joao_vp_rodrigues@outlook.com">Enviar e-mail</a>
            <a className="botao" href="https://www.linkedin.com/in/devjotta" rel="me noreferrer">LinkedIn</a>
            <a className="botao" href="https://github.com/devjottave" rel="me noreferrer">GitHub</a>
          </div>
          <p className="endereco">joao_vp_rodrigues@outlook.com</p>
          <Letreiro />
        </div>
      </footer>
    </>
  );
}
