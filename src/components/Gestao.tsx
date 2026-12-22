"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { reais } from "@/data/formato";
import { Icone, type NomeIcone } from "./Icones";

type Setor = "Cozinha" | "Bar";
type Item = { icone: NomeIcone; nome: string; plural: string; preco: number; setor: Setor };
type Linha = { item: Item; quantidade: number };
type Comanda = { id: number; setor: Setor; linhas: Linha[]; pronta: boolean };

const CARDAPIO: Item[] = [
  { icone: "peixe", nome: "Porção de tilápia", plural: "porções de tilápia", preco: 58, setor: "Cozinha" },
  { icone: "batata", nome: "Batata frita", plural: "batatas fritas", preco: 32, setor: "Cozinha" },
  { icone: "suco", nome: "Suco de laranja", plural: "sucos de laranja", preco: 12, setor: "Bar" },
  { icone: "agua", nome: "Água com gás", plural: "águas com gás", preco: 6, setor: "Bar" },
];
const VAZIO = [0, 0, 0, 0];
const descrever = (item: Item, q: number) => `${q} ${q === 1 ? item.nome.toLowerCase() : item.plural}`;

export function Gestao() {
  const parado = useReducedMotion();
  const [carrinho, setCarrinho] = useState([1, 0, 2, 0]);
  const [comandas, setComandas] = useState<Comanda[]>([]);
  const [conta, setConta] = useState(VAZIO);
  const [taxa, setTaxa] = useState(true);
  const [pessoas, setPessoas] = useState(1);
  const [paga, setPaga] = useState(false);
  const proximo = useRef(1);

  const itens = carrinho.reduce((s, q) => s + q, 0);
  const subtotal = conta.reduce((s, q, i) => s + q * CARDAPIO[i].preco, 0);
  const total = subtotal * (taxa ? 1.1 : 1);
  const pendentes = comandas.filter((c) => !c.pronta).length;

  const mudar = (i: number, d: number) => setCarrinho((c) => c.map((q, n) => (n === i ? Math.min(9, Math.max(0, q + d)) : q)));

  function enviar() {
    const novas = (["Cozinha", "Bar"] as Setor[]).flatMap((setor) => {
      const linhas = CARDAPIO.map((item, i) => ({ item, quantidade: carrinho[i] })).filter((l) => l.quantidade && l.item.setor === setor);
      return linhas.length ? [{ id: proximo.current++, setor, linhas, pronta: false }] : [];
    });
    setComandas((c) => [...c, ...novas]);
    setConta((c) => (paga ? carrinho : c.map((q, i) => q + carrinho[i])));
    setPaga(false);
    setCarrinho(VAZIO);
  }

  function reiniciar() {
    setCarrinho([1, 0, 2, 0]);
    setComandas([]);
    setConta(VAZIO);
    setTaxa(true);
    setPessoas(1);
    setPaga(false);
  }

  return (
    <div className="demo demo-gestao">
      <div className="folha cliente">
        <p className="mesa-nome">Mesa 12</p>
        <h3>O que vai ser hoje?</h3>
        <ul className="cardapio">
          {CARDAPIO.map((item, i) => (
            <li key={item.nome}>
              <span className="selo-icone"><Icone nome={item.icone} /></span>
              <div className="prato"><b>{item.nome}</b><span>{reais(item.preco)}</span></div>
              <div className="contador">
                <button type="button" aria-label={`Tirar ${item.nome}`} onClick={() => mudar(i, -1)} disabled={!carrinho[i]}>−</button>
                <motion.span key={carrinho[i]} initial={parado ? false : { scale: 1.5 }} animate={{ scale: 1 }}>{carrinho[i]}</motion.span>
                <button type="button" aria-label={`Adicionar ${item.nome}`} onClick={() => mudar(i, 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>
        <button type="button" className="botao cor" disabled={!itens} onClick={enviar}>
          {itens ? `Enviar pedido com ${itens} ${itens === 1 ? "item" : "itens"}` : "Escolha um item"}
        </button>
      </div>

      <div className="folha setores">
        {(["Cozinha", "Bar"] as Setor[]).map((setor) => {
          const fila = comandas.filter((c) => c.setor === setor && !c.pronta);
          return (
            <div key={setor}>
              <h3>{setor}</h3>
              {!fila.length && <p className="vazio curto">{comandas.some((c) => c.setor === setor) ? "Tudo entregue." : "Aguardando pedidos."}</p>}
              <AnimatePresence initial={false}>
                {fila.slice(0, 3).map((c) => (
                  <motion.article
                    key={c.id}
                    layout={!parado}
                    className="cartao"
                    initial={parado ? false : { y: -24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={parado ? { opacity: 0 } : { x: 80, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 240, damping: 22 }}
                  >
                    <b>Mesa 12</b>
                    {c.linhas.map((l) => <span key={l.item.nome}>{descrever(l.item, l.quantidade)}</span>)}
                    <div className="escolha">
                      <button type="button" onClick={() => setComandas((lista) => lista.map((x) => (x.id === c.id ? { ...x, pronta: true } : x)))}>Pronto</button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="folha caixa">
        <div className="lista-topo">
          <h3>Conta da mesa 12</h3>
          <button type="button" className="ligacao" onClick={reiniciar}>Reiniciar</button>
        </div>
        {subtotal === 0 ? <p className="vazio curto">A conta da mesa se monta sozinha a cada pedido.</p> : (
          <>
            <ul className="conta">
              {CARDAPIO.map((item, i) => conta[i] > 0 && <li key={item.nome}><span>{descrever(item, conta[i])}</span><span>{reais(conta[i] * item.preco)}</span></li>)}
            </ul>
            <label className="marcar"><input id="taxa" type="checkbox" checked={taxa} disabled={paga} onChange={(e) => setTaxa(e.target.checked)} /> Taxa de serviço de 10%</label>
            <label>Dividir por
              <select id="pessoas" value={pessoas} disabled={paga} onChange={(e) => setPessoas(Number(e.target.value))}>
                {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} {n === 1 ? "pessoa" : "pessoas"}</option>)}
              </select>
            </label>
            <p className="total"><strong>{reais(total)}</strong>{pessoas > 1 && <span>{reais(total / pessoas)} para cada um</span>}</p>
            {paga ? <p className="etiqueta">Conta paga</p> : (
              <button type="button" className="botao cor" disabled={pendentes > 0} onClick={() => setPaga(true)}>
                {pendentes ? "Aguardando entrega" : "Fechar a conta"}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
