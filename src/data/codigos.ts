export const CODIGO_MONITOR = `export function distanciaKm(a: Cidade, b: Cidade): number {
  const rad = (g: number) => (g * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) *
    Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) * 1.3);
}

if (km >= limite) {
  const nova = { frota, de, para, km, hora: horaAtual() };
  setViagens((lista) => [nova, ...lista].slice(0, 3));
}`;

export const CODIGO_GESTAO = `function enviar() {
  const novas = ["Cozinha", "Bar"].flatMap((setor) => {
    const linhas = CARDAPIO
      .map((item, i) => ({ item, quantidade: carrinho[i] }))
      .filter((l) => l.quantidade && l.item.setor === setor);

    return linhas.length
      ? [{ id: proximo.current++, setor, linhas, pronta: false }]
      : [];
  });

  setComandas((fila) => [...fila, ...novas]);
  setCarrinho(VAZIO);
}`;

export const CODIGO_STUDIO = `const post = POSTS[qual];
const agendado = agenda[dia] === post.curto;

function aprovar() {
  setAgenda((atual) => ({ ...atual, [dia]: post.curto }));
}

function outro() {
  setQual((q) => (q + 1) % POSTS.length);
  setPagina(0);
}`;
