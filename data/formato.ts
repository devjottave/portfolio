import { htmlLang, type Locale } from "@/i18n/routing";

export const reais = (v: number, idioma: Locale = "pt") => v.toLocaleString(htmlLang[idioma], { style: "currency", currency: "BRL", currencyDisplay: "narrowSymbol" });
export const horaAtual = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
