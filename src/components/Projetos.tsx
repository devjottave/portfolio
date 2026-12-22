"use client";

import { useRef, useState, type ComponentType, type CSSProperties, type MouseEvent } from "react";
import { CODIGO_GESTAO, CODIGO_MONITOR, CODIGO_STUDIO } from "@/data/codigos";
import { Codigo } from "./Codigo";
import { Gestao } from "./Gestao";
import { Monitor } from "./Monitor";
import { Studio } from "./Studio";
import { Tanktoons } from "./Tanktoons";
import { VitrineGestao, VitrineJogo, VitrineMonitor, VitrineStudio } from "./Vitrines";

type Projeto = {
  id: string; titulo: string; estado: string; antes: string; agora: string; rotuloAgora: string;
  detalhe: string; tecnologias: string; nota: string; codigo?: string; Demo: ComponentType; Vitrine: ComponentType; chamada: string;
};

const PROJETOS: Projeto[] = [
  {
    id: "monitor", titulo: "Monitor de viagens", estado: "Em uso",
    antes: "Conferir as viagens uma a uma levava cerca de 15 minutos.",
    rotuloAgora: "Agora", agora: "O alerta chega sozinho e a mesma tarefa leva 5.",
    detalhe: "Feito para uma empresa de guincho. Uma extensão de navegador acompanha os atendimentos, calcula a distância e avisa quando um caminhão vai longe e pode voltar com carga.",
    tecnologias: "JavaScript, HTML, CSS, SQL e Supabase",
    nota: "Motoristas e viagens inventados. Distância em linha reta mais 30%; o sistema real calcula por estrada.",
    codigo: CODIGO_MONITOR,
    Demo: Monitor,
    Vitrine: VitrineMonitor,
    chamada: "Avisa sozinho quando um caminhão vai longe e pode voltar com carga.",
  },
  {
    id: "gestao", titulo: "Gestão para restaurante", estado: "Em desenvolvimento",
    antes: "O cliente espera o garçom para conseguir pedir.",
    rotuloAgora: "Com o sistema", agora: "Ele pede pela mesa e cada item cai na cozinha ou no bar.",
    detalhe: "Criado com um pesqueiro da região, em visitas ao local. Reúne pedido por QR Code, cozinha, bar, caixa, estoque e clientes. A versão para instalar vai funcionar sem internet.",
    tecnologias: "TypeScript, React, Next.js, SQL e Supabase",
    nota: "Cardápio, mesa e preços inventados.",
    codigo: CODIGO_GESTAO,
    Demo: Gestao,
    Vitrine: VitrineGestao,
    chamada: "Do pedido na mesa à conta fechada, sem papel.",
  },
  {
    id: "studio", titulo: "Studio de conteúdo", estado: "Projeto pessoal",
    antes: "Escrever, montar e lembrar de publicar todos os dias.",
    rotuloAgora: "Agora", agora: "Eu reviso e o post sai no horário marcado.",
    detalhe: "O painel que cuida do meu perfil sobre programação no Instagram: fila de ideias, montagem das imagens, aprovação, agendamento e números de alcance.",
    tecnologias: "TypeScript, React, Next.js, SQL e Supabase",
    nota: "Publicações de exemplo.",
    codigo: CODIGO_STUDIO,
    Demo: Studio,
    Vitrine: VitrineStudio,
    chamada: "Revisar, agendar e publicar no mesmo lugar.",
  },
  {
    id: "jogo", titulo: "Tanktoons", estado: "Em construção",
    antes: "Uma ideia: tanques de guerra com jeito de desenho animado.",
    rotuloAgora: "Agora", agora: "Já dá para dirigir, pular, mirar e enfrentar um adversário.",
    detalhe: "Um jogo 3D de batalha numa ilha. O adversário é controlado pelo computador, e o modo online entre jogadores vem depois. Aqui você testa o tanque inicial do jogo.",
    tecnologias: "C# e Unity 6 no jogo, Three.js nesta demonstração",
    nota: "Arena feita para o site com o tanque original do jogo.",
    Demo: Tanktoons,
    Vitrine: VitrineJogo,
    chamada: "Batalha de tanques em estilo cartoon. Dirija o tanque inicial.",
  },
];

const SEM_MOVIMENTO = "(prefers-reduced-motion: reduce)";

export function Projetos() {
  const janela = useRef<HTMLDialogElement>(null);
  const origem = useRef("50% 50%");
  const [aberto, setAberto] = useState<string | null>(null);
  const [verCodigo, setVerCodigo] = useState(false);
  const indice = PROJETOS.findIndex((x) => x.id === aberto);
  const p = PROJETOS[indice];
  const seguinte = PROJETOS[(indice + 1) % PROJETOS.length];

  function abrir(id: string, e?: MouseEvent) {
    setAberto(id);
    setVerCodigo(false);
    const d = janela.current;
    if (!d || d.open) return;
    origem.current = e?.clientX ? `${e.clientX}px ${e.clientY}px` : "50% 50%";
    d.showModal();
    if (!matchMedia(SEM_MOVIMENTO).matches)
      d.animate([{ clipPath: `circle(0 at ${origem.current})` }, { clipPath: `circle(150vmax at ${origem.current})` }], { duration: 750, easing: "cubic-bezier(.5,0,.2,1)" });
  }

  function fechar() {
    const d = janela.current;
    if (!d?.open) return;
    if (matchMedia(SEM_MOVIMENTO).matches) return d.close();
    d.animate([{ clipPath: `circle(120vmax at ${origem.current})` }, { clipPath: `circle(0 at ${origem.current})` }], { duration: 480, easing: "cubic-bezier(.5,0,.2,1)" }).onfinish = () => d.close();
  }

  function avancar() {
    setAberto(seguinte.id);
    setVerCodigo(false);
    janela.current?.scrollTo({ top: 0 });
  }

  return (
    <section className="projetos" id="projetos">
      <div className="faixa">
        <header className="cabeca surgir">
          <h2>Quatro projetos, todos para testar</h2>
          <p>Cada um nasceu de um problema de verdade. Abra e use uma versão reduzida, com dados de exemplo.</p>
        </header>
        <div className="pilha">
          {PROJETOS.map((x, i) => (
            <article key={x.id} className={`vidro projeto ${x.id}`} style={{ "--i": i } as CSSProperties}>
              <div className="projeto-texto">
                <p className="estado">{x.estado}</p>
                <h3>{x.titulo}</h3>
                <p>{x.chamada}</p>
                <dl>
                  <div><dt>Antes</dt><dd>{x.antes}</dd></div>
                  <div><dt>{x.rotuloAgora}</dt><dd>{x.agora}</dd></div>
                </dl>
                <button type="button" className="botao claro" onClick={(e) => abrir(x.id, e)}>{x.id === "jogo" ? "Jogar agora" : "Testar agora"}</button>
              </div>
              <div className="projeto-visual" aria-hidden="true"><x.Vitrine /></div>
            </article>
          ))}
        </div>
      </div>

      <dialog ref={janela} className={`painel ${p?.id ?? ""}`} aria-label={p?.titulo} onCancel={(e) => { e.preventDefault(); fechar(); }} onClose={() => setAberto(null)}>
        {p && (
          <>
            <div className="painel-topo">
              <div className="faixa">
                <button type="button" className="botao" onClick={fechar}>Fechar</button>
                <button type="button" className="botao" onClick={avancar}>Próximo<span className="proximo-nome">: {seguinte.titulo}</span></button>
              </div>
            </div>
            <div className="faixa painel-corpo" key={p.id}>
              <div className="painel-cabeca">
                <div>
                  <h2>{p.titulo}</h2>
                  <p>{p.detalhe}</p>
                </div>
                {p.codigo && (
                  <div className="modo" role="group" aria-label="Modo de exibição">
                    <button type="button" aria-pressed={!verCodigo} onClick={() => setVerCodigo(false)}>Testar</button>
                    <button type="button" aria-pressed={verCodigo} onClick={() => setVerCodigo(true)}>Ver código</button>
                  </div>
                )}
              </div>
              <div hidden={verCodigo}><p.Demo /></div>
              {verCodigo && p.codigo && <Codigo texto={p.codigo} />}
              <p className="nota"><span>{p.tecnologias}</span><span>{verCodigo ? "Trecho resumido desta demonstração." : p.nota}</span></p>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
