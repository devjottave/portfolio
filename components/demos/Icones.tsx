import type { ReactNode } from "react";

const TRACOS = {
  peixe: <><path d="M3 12c3-5 7-6.500 10-6.500 4 0 6.500 3 8 6.500-1.500 3.500-4 6.500-8 6.500-3 0-7-1.500-10-6.500Z" /><path d="M3 12 1.500 7.500M3 12l-1.500 4.500" /><circle cx="16.500" cy="10.500" r=".6" fill="currentColor" /></>,
  batata: <><path d="m6 10 1.500 11h9L18 10Z" /><path d="M8 10V4M11 10V2.500M14 10V4.500M17 10V6" /></>,
  suco: <><path d="M6 8h12l-1.500 13h-9Z" /><path d="M6.700 13h10.600M12 8l2-5.500h3.500" /></>,
  agua: <><path d="M10 2.500h4v4l1.800 3.200c.8 1.300.7 2.300.7 3.300v6.500a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V13c0-1-.1-2 .7-3.300L10 6.500Z" /><path d="M7.500 13.500h9" /></>,
  caminhao: <><path d="M2 6.500h11.500V17H2ZM13.500 10h4l3.500 3.500V17h-7.500" /><circle cx="6.500" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
  sino: <><path d="M6 10a6 6 0 0 1 12 0c0 5 2 6.500 2 6.500H4S6 15 6 10ZM10 20h4" /></>,
  volta: <><path d="M9 14 4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></>,
  certo: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  coracao: <path d="M12 20.500S3 15.500 3 9.300A4.800 4.800 0 0 1 12 7a4.800 4.800 0 0 1 9 2.300c0 6.200-9 11.200-9 11.200Z" />,
  relogio: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5.500l3.500 2" /></>,
} satisfies Record<string, ReactNode>;

export type NomeIcone = keyof typeof TRACOS;

export function Icone({ nome }: { nome: NomeIcone }) {
  return (
    <svg className="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {TRACOS[nome]}
    </svg>
  );
}
