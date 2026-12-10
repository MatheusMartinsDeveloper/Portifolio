import type { Metadata } from "next";
import "./styles/globals.scss";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AOSInitializer from "./components/AOSInitializer";

export const metadata: Metadata = {
  title: "Matheus Martins | Portfólio",
  description: "Meu portfólio pessoal, onde apresento meus projetos, habilidades e informações de contato.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ]
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="pt-br">
      <body>
        <AOSInitializer />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}