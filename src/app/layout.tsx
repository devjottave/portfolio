import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "dev.jotta, João Victor",
  description:
    "Portfólio de João Victor Peters Rodrigues: sistemas, automações e jogos, com demonstrações para testar no navegador.",
  openGraph: { locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0b0c0f" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-tema="escuro" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try{if(localStorage.getItem("tema")==="claro")document.documentElement.dataset.tema="claro"}catch(e){}' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
