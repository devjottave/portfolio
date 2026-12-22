"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { reais } from "@/data/formato";
import { Icone, type NomeIcone } from "./Icones";

type Pedido = { id: number; mesa: string; item: string; icone: NomeIcone; valor: number; etapa: number };

const ETAPAS = ["Novos", "Em preparo", "Prontos"];
const MODELOS: Omit<Pedido, "id" | "etapa">[] = [
  { mesa: "Mesa 4", item: "Porção de tilápia", icone: "peixe", valor: 58 },
  { mesa: "Mesa 9", item: "2 sucos de laranja", icone: "suco", valor: 24 },
  { mesa: "Mesa 2", item: "Batata frita", icone: "batata", valor: 32 },
  { mesa: "Mesa 7", item: "3 águas com gás", icone: "agua", valor: 18 },
  { mesa: "Mesa 12", item: "Porção de tilápia", icone: "peixe", valor: 58 },
  { mesa: "Mesa 5", item: "Batata frita", icone: "batata", valor: 32 },
];
const INICIAIS: Pedido[] = [2, 1, 1, 0, 0].map((etapa, i) => ({ ...MODELOS[i], id: i, etapa }));

function avancar(lista: Pedido[], passo: number): Pedido[] {
  const alvo = [2, 1, 0][passo % 3];
  const primeiro = lista.find((p) => p.etapa === alvo);
  if (!primeiro) return lista;
  if (alvo < 2) return lista.map((p) => (p === primeiro ? { ...p, etapa: alvo + 1 } : p));
  const id = Math.max(...lista.map((p) => p.id)) + 1;
  return [...lista.filter((p) => p !== primeiro), { ...MODELOS[id % MODELOS.length], id, etapa: 0 }];
}

export function Abertura() {
  const parado = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [pedidos, setPedidos] = useState(INICIAIS);
  const [entregues, setEntregues] = useState({ quantos: 41, total: 1874 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.12"] });
  const suave = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const rotateX = useTransform(suave, [0, 1], [18, 0]);
  const scale = useTransform(suave, [0, 1], [0.93, 1]);

  useEffect(() => {
    if (parado) return;
    let passo = 0;
    const relogio = setInterval(() => {
      if (document.hidden) return;
      const saiu = passo % 3 === 0;
      setPedidos((lista) => avancar(lista, passo));
      passo++;
      if (saiu) setEntregues((e) => ({ quantos: e.quantos + 1, total: e.total + MODELOS[e.quantos % MODELOS.length].valor }));
    }, 1700);
    return () => clearInterval(relogio);
  }, [parado]);

  return (
    <section className="abertura" id="inicio">
      <div className="luzes" aria-hidden="true"><i /><i /><i /></div>
      <div className="faixa">
        <div className="abertura-texto">
          <h1>Software para problemas reais</h1>
          <p>Sou João Victor. Crio sistemas web e automações que já economizam tempo de quem trabalha.</p>
          <div className="botoes">
            <a className="botao claro" href="#projetos">Ver projetos</a>
            <a className="botao" href="#contato">Falar comigo</a>
          </div>
        </div>

        <div className="cenario" ref={ref}>
          <motion.div className="moldura" style={parado ? undefined : { rotateX, scale }} role="img" aria-label="Exemplo do sistema de gestão, com pedidos passando de novos para prontos">
            <div className="tela">
              <div className="numeros">
                <div><span>Pedidos entregues hoje</span><strong>{entregues.quantos}</strong></div>
                <div><span>Vendas do dia</span><strong>{reais(entregues.total)}</strong></div>
                <div><span>Tempo médio</span><strong>12 min</strong></div>
              </div>
              <div className="etapas">
                {ETAPAS.map((nome, etapa) => (
                  <div className={`etapa e${etapa}`} key={nome}>
                    <h3>{nome}<span>{pedidos.filter((p) => p.etapa === etapa).length}</span></h3>
                    <AnimatePresence initial={false} mode="popLayout">
                      {pedidos.filter((p) => p.etapa === etapa).map((p) => (
                        <motion.div
                          key={p.id}
                          layoutId={`pedido-${p.id}`}
                          className="pedido"
                          initial={{ opacity: 0, y: 24, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ type: "spring", stiffness: 210, damping: 27 }}
                        >
                          <span className="selo-icone"><Icone nome={p.icone} /></span>
                          <span><b>{p.mesa}</b>{p.item}</span>
                          <em>{reais(p.valor)}</em>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
          <div className="flutua f1"><span className="selo-icone"><Icone nome="sino" /></span><span><b>Viagem longa: 390 km</b>Retorno livre para divulgar</span></div>
          <div className="flutua f2"><span className="selo-icone"><Icone nome="certo" /></span><span><b>Post publicado</b>Terça, às 18h</span></div>
          <p className="aviso-dados">Telas dos meus projetos com dados de exemplo</p>
        </div>
      </div>
    </section>
  );
}
