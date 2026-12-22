"use client";

import type { ComponentType, KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Gestao } from "./Gestao";
import { Jogo } from "./Jogo";
import { Monitor } from "./Monitor";
import { Studio } from "./Studio";

type Projeto = {
  id: string; aba: string; titulo: string; estado: string; antes: string; agora: string; rotuloAgora: string;
  detalhe: string; tecnologias: string; nota: string; Demo: ComponentType;
};

const PROJETOS: Projeto[] = [
  {
    id: "monitor", aba: "Viagens", titulo: "Monitor de viagens", estado: "Em uso",
    antes: "Conferir as viagens uma a uma levava cerca de 15 minutos.",
    rotuloAgora: "Agora", agora: "O alerta chega sozinho e a mesma tarefa leva 5.",
    detalhe: "Feito para uma empresa de guincho. Uma extensão de navegador acompanha os atendimentos, calcula a distância e avisa quando um caminhão vai longe e pode voltar com carga.",
    tecnologias: "JavaScript, HTML, CSS, SQL e Supabase",
    nota: "Motoristas e viagens inventados. Distância em linha reta mais 30%; o sistema real calcula por estrada.",
    Demo: Monitor,
  },
  {
    id: "gestao", aba: "Pedidos", titulo: "Gestão para restaurante", estado: "Em desenvolvimento",
    antes: "O cliente espera o garçom para conseguir pedir.",
    rotuloAgora: "Com o sistema", agora: "Ele pede pela mesa e cada item cai na cozinha ou no bar.",
    detalhe: "Criado com um pesqueiro da região, em visitas ao local. Reúne pedido por QR Code, cozinha, bar, caixa, estoque e clientes. A versão para instalar vai funcionar sem internet.",
    tecnologias: "TypeScript, React, Next.js, SQL e Supabase",
    nota: "Cardápio, mesa e preços inventados.",
    Demo: Gestao,
  },
  {
    id: "studio", aba: "Publicações", titulo: "Studio de conteúdo", estado: "Projeto pessoal",
    antes: "Escrever, montar e lembrar de publicar todos os dias.",
    rotuloAgora: "Agora", agora: "Eu reviso e o post sai no horário marcado.",
    detalhe: "O painel que cuida do meu perfil sobre programação no Instagram: fila de ideias, montagem das imagens, aprovação, agendamento e números de alcance.",
    tecnologias: "TypeScript, React, Next.js, SQL e Supabase",
    nota: "Publicações de exemplo.",
    Demo: Studio,
  },
  {
    id: "jogo", aba: "Jogo", titulo: "Balloon Tanks", estado: "Em construção",
    antes: "Uma ideia: tanques de balão brigando numa ilha.",
    rotuloAgora: "Agora", agora: "Já dá para dirigir, pular, mirar e enfrentar um adversário.",
    detalhe: "Um jogo 3D de tanques infláveis. O adversário é controlado pelo computador, e o modo online entre jogadores vem depois.",
    tecnologias: "C# e Unity 6",
    nota: "O vídeo do jogo entra aqui quando ele estiver pronto.",
    Demo: Jogo,
  },
];

export function Projetos({ atual, mudar }: { atual: string; mudar: (id: string) => void }) {
  const parado = useReducedMotion();
  const indice = Math.max(0, PROJETOS.findIndex((p) => p.id === atual));
  const p = PROJETOS[indice];

  function teclado(e: KeyboardEvent) {
    const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const novo = PROJETOS[(indice + passo + PROJETOS.length) % PROJETOS.length].id;
    mudar(novo);
    document.getElementById(`aba-${novo}`)?.focus();
  }

  return (
    <section className="projetos" id="projetos">
      <div className="faixa">
        <header className="cabeca surgir">
          <h2>Abra uma pasta e teste</h2>
          <p>São versões reduzidas dos meus projetos, com dados inventados. Pode mexer em tudo.</p>
        </header>
        <div className="abas" role="tablist" aria-label="Projetos" onKeyDown={teclado}>
          {PROJETOS.map((x) => (
            <button key={x.id} id={`aba-${x.id}`} type="button" role="tab" aria-selected={x.id === p.id} aria-controls="pasta" tabIndex={x.id === p.id ? 0 : -1} className={`aba ${x.id}`} onClick={() => mudar(x.id)}>
              {x.aba}
            </button>
          ))}
        </div>
        <div className={`pasta ${p.id}`} id="pasta" role="tabpanel" aria-labelledby={`aba-${p.id}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.id}
              initial={parado ? false : { y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
            >
              <div className="resumo">
                <div>
                  <h3>{p.titulo}</h3>
                  <p className="estado">{p.estado}</p>
                  <p>{p.detalhe}</p>
                </div>
                <dl className="mudanca">
                  <div><dt>Antes</dt><dd>{p.antes}</dd></div>
                  <div><dt>{p.rotuloAgora}</dt><dd>{p.agora}</dd></div>
                </dl>
              </div>
              <p.Demo />
              <p className="nota"><span>{p.tecnologias}</span><span>{p.nota}</span></p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
