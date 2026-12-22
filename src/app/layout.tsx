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
    "Portfólio de João Victor Peters Rodrigues: sistemas internos e automações, com demonstrações para testar no navegador.",
  openGraph: { locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0b1020" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
