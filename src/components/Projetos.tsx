"use client";

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { CODIGO_GESTAO, CODIGO_MONITOR, CODIGO_STUDIO } from "@/data/codigos";
import { Codigo } from "./Codigo";
import { Gestao } from "./Gestao";
import { Monitor } from "./Monitor";
import { PreviaGestao, PreviaJogo, PreviaMonitor, PreviaStudio } from "./Previas";
import { Studio } from "./Studio";
import { Tanktoons } from "./Tanktoons";

type Projeto = {
  id: string; titulo: string; estado: string; antes: string; agora: string; rotuloAgora: string;
  detalhe: string; tecnologias: string; nota: string; codigo?: string; Demo: ComponentType; previa: ReactNode; chamada: string;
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
    previa: <PreviaMonitor />,
    chamada: "Avisa sozinho quando um caminhão pode voltar com carga.",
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
    previa: <PreviaGestao />,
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
    previa: <PreviaStudio />,
    chamada: "Revisar, agendar e publicar no mesmo lugar.",
  },
  {
    id: "jogo", titulo: "Tanktoons", estado: "Em construção",
    antes: "Uma ideia: tanques de guerra com jeito de desenho animado.",
    rotuloAgora: "Agora", agora: "Já dá para dirigir, pular, mirar e enfrentar um adversário.",
    detalhe: "Um jogo 3D de batalha numa ilha. O adversário é controlado pelo computador, e o modo online entre jogadores vem depois. Aqui você testa o tanque inicial do jogo.",
    tecnologias: "C# e Unity 6 no jogo, Three.js nesta demonstração",
    nota: "O vídeo do jogo entra aqui quando ele estiver pronto.",
    Demo: Tanktoons,
    previa: <PreviaJogo />,
    chamada: "Batalha de tanques em estilo cartoon. Dirija o tanque inicial.",
  },
];

const SEM_MOVIMENTO = "(prefers-reduced-motion: reduce)";

export function Projetos() {
  const janela = useRef<HTMLDialogElement>(null);
  const grade = useRef<HTMLDivElement>(null);
  const [aberto, setAberto] = useState<string | null>(null);
  const [verCodigo, setVerCodigo] = useState(false);
  const indice = PROJETOS.findIndex((x) => x.id === aberto);
  const p = PROJETOS[indice];
  const seguinte = PROJETOS[(indice + 1) % PROJETOS.length];

  function recorte(id: string) {
    const r = grade.current?.querySelector(`[data-projeto="${id}"]`)?.getBoundingClientRect();
    if (!r) return "inset(40% 30% round 20px)";
    return `inset(${Math.max(0, r.top)}px ${innerWidth - r.right}px ${Math.max(0, innerHeight - r.bottom)}px ${r.left}px round 20px)`;
  }

  function abrir(id: string) {
    setAberto(id);
    setVerCodigo(false);
    const d = janela.current;
    if (!d || d.open) return;
    const inicio = recorte(id);
    d.showModal();
    if (!matchMedia(SEM_MOVIMENTO).matches)
      d.animate([{ clipPath: inicio }, { clipPath: "inset(0 round 0)" }], { duration: 520, easing: "cubic-bezier(.2,.85,.2,1)" });
  }

  function fechar() {
    const d = janela.current;
    if (!d?.open || !aberto) return;
    if (matchMedia(SEM_MOVIMENTO).matches) return d.close();
    d.animate([{ clipPath: "inset(0 round 0)", opacity: 1 }, { clipPath: recorte(aberto), opacity: 1, offset: 0.85 }, { clipPath: recorte(aberto), opacity: 0 }], { duration: 360, easing: "cubic-bezier(.4,0,.2,1)" }).onfinish = () => d.close();
  }

  function avancar() {
    setAberto(seguinte.id);
    setVerCodigo(false);
    janela.current?.scrollTo({ top: 0 });
  }

  const abrirAtual = useRef(abrir);
  useEffect(() => { abrirAtual.current = abrir; });
  useEffect(() => {
    const ouvir = (e: Event) => abrirAtual.current((e as CustomEvent<string>).detail);
    addEventListener("abrir-projeto", ouvir);
    return () => removeEventListener("abrir-projeto", ouvir);
  }, []);

  return (
    <section className="projetos" id="projetos">
      <div className="faixa">
        <header className="cabeca surgir">
          <h2>Projetos que você pode testar</h2>
          <p>Abra um cartão, use a versão reduzida e veja um trecho do código.</p>
        </header>
        <div className="grade" ref={grade}>
          {PROJETOS.map((x) => (
            <button key={x.id} type="button" data-projeto={x.id} className={`janela projeto ${x.id}`} onClick={() => abrir(x.id)}>
              <span className="previa" aria-hidden="true">{x.previa}</span>
              <span className="legenda">
                <span className="titulo">{x.titulo}<span className="estado">{x.estado}</span></span>
                <span className="chamada">{x.chamada}</span>
              </span>
            </button>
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
              <div className="resumo">
                <div>
                  <h2>{p.titulo} <span className="estado">{p.estado}</span></h2>
                  <p>{p.detalhe}</p>
                </div>
                <dl className="mudanca">
                  <div><dt>Antes</dt><dd>{p.antes}</dd></div>
                  <div><dt>{p.rotuloAgora}</dt><dd>{p.agora}</dd></div>
                </dl>
              </div>
              {p.codigo && (
                <div className="modo" role="group" aria-label="Modo de exibição">
                  <button type="button" aria-pressed={!verCodigo} onClick={() => setVerCodigo(false)}>Testar</button>
                  <button type="button" aria-pressed={verCodigo} onClick={() => setVerCodigo(true)}>Ver código</button>
                </div>
              )}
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
