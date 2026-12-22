import { CODIGO_IDIOMA, type Idioma } from "./textos";

export const reais = (v: number, idioma: Idioma = "pt") => v.toLocaleString(CODIGO_IDIOMA[idioma], { style: "currency", currency: "BRL" });
export const horaAtual = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
