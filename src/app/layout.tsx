import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "João Victor, desenvolvimento e automação",
  description:
    "Portfólio de João Victor Peters Rodrigues: sistemas internos e automações, com demonstrações para testar no navegador.",
  openGraph: { locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
