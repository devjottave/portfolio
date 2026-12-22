"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { reais } from "@/data/formato";
import { Icone, type NomeIcone } from "./Icones";
import { usePreferencias } from "./Preferencias";

type Setor = "Cozinha" | "Bar";
type Item = { icone: NomeIcone; posicao: number; preco: number; setor: Setor };
type Linha = { item: Item; quantidade: number };
type Comanda = { id: number; setor: Setor; linhas: Linha[]; pronta: boolean };

const CARDAPIO: Item[] = [
  { icone: "peixe", posicao: 0, preco: 58, setor: "Cozinha" },
  { icone: "batata", posicao: 1, preco: 32, setor: "Cozinha" },
  { icone: "suco", posicao: 2, preco: 12, setor: "Bar" },
  { icone: "agua", posicao: 3, preco: 6, setor: "Bar" },
];
const VAZIO = [0, 0, 0, 0];
const EXEMPLO: Comanda[] = [
  { id: -1, setor: "Cozinha", linhas: [{ item: CARDAPIO[0], quantidade: 1 }], pronta: false },
  { id: -2, setor: "Bar", linhas: [{ item: CARDAPIO[2], quantidade: 2 }], pronta: false },
];

export function Gestao({ exemplo = false }: { exemplo?: boolean }) {
  const parado = useReducedMotion();
  const { t, idioma } = usePreferencias();
  const g = t.gestao;
  const nome = (item: Item) => g.cardapio[item.posicao][0];
  const descrever = (item: Item, q: number) => `${q} ${q === 1 ? nome(item).toLowerCase() : g.cardapio[item.posicao][1]}`;
  const dinheiro = (v: number) => reais(v, idioma);
  const [carrinho, setCarrinho] = useState(exemplo ? [0, 1, 0, 1] : [1, 0, 2, 0]);
  const [comandas, setComandas] = useState<Comanda[]>(exemplo ? EXEMPLO : []);
  const [conta, setConta] = useState(exemplo ? [1, 0, 2, 0] : VAZIO);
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
        <p className="mesa-nome">{g.mesa}</p>
        <h3>{g.pergunta}</h3>
        <ul className="cardapio">
          {CARDAPIO.map((item, i) => (
            <li key={item.posicao}>
              <span className="selo-icone"><Icone nome={item.icone} /></span>
              <div className="prato"><b>{nome(item)}</b><span>{dinheiro(item.preco)}</span></div>
              <div className="contador">
                <button type="button" aria-label={`${g.tirar} ${nome(item)}`} onClick={() => mudar(i, -1)} disabled={!carrinho[i]}>−</button>
                <motion.span key={carrinho[i]} initial={parado ? false : { scale: 1.5 }} animate={{ scale: 1 }}>{carrinho[i]}</motion.span>
                <button type="button" aria-label={`${g.adicionar} ${nome(item)}`} onClick={() => mudar(i, 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>
        <button type="button" className="botao cor" disabled={!itens} onClick={enviar}>
          {itens ? `${g.enviar} ${itens} ${itens === 1 ? g.item : g.itens}` : g.escolha}
        </button>
      </div>

      <div className="folha setores">
        {(["Cozinha", "Bar"] as Setor[]).map((setor) => {
          const fila = comandas.filter((c) => c.setor === setor && !c.pronta);
          return (
            <div key={setor}>
              <h3>{g[setor]}</h3>
              {!fila.length && <p className="vazio curto">{comandas.some((c) => c.setor === setor) ? g.entregue : g.aguardando}</p>}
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
                    <b>{g.mesa}</b>
                    {c.linhas.map((l) => <span key={l.item.posicao}>{descrever(l.item, l.quantidade)}</span>)}
                    <div className="escolha">
                      <button type="button" onClick={() => setComandas((lista) => lista.map((x) => (x.id === c.id ? { ...x, pronta: true } : x)))}>{g.pronto}</button>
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
          <h3>{g.conta}</h3>
          <button type="button" className="ligacao" onClick={reiniciar}>{t.comum.reiniciar}</button>
        </div>
        {subtotal === 0 ? <p className="vazio curto">{g.contaVazia}</p> : (
          <>
            <ul className="conta">
              {CARDAPIO.map((item, i) => conta[i] > 0 && <li key={item.posicao}><span>{descrever(item, conta[i])}</span><span>{dinheiro(conta[i] * item.preco)}</span></li>)}
            </ul>
            <label className="marcar"><input type="checkbox" checked={taxa} disabled={paga} onChange={(e) => setTaxa(e.target.checked)} /> {g.taxa}</label>
            <label>{g.dividir}
              <select value={pessoas} disabled={paga} onChange={(e) => setPessoas(Number(e.target.value))}>
                {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} {n === 1 ? g.pessoa : g.pessoas}</option>)}
              </select>
            </label>
            <p className="total"><strong>{dinheiro(total)}</strong>{pessoas > 1 && <span>{dinheiro(total / pessoas)} {g.cada}</span>}</p>
            {paga ? <p className="etiqueta">{g.paga}</p> : (
              <button type="button" className="botao cor" disabled={pendentes > 0} onClick={() => setPaga(true)}>
                {pendentes ? g.espera : g.fechar}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
