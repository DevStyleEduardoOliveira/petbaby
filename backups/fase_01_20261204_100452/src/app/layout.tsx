import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "PETBABY | Banho, Tosa e Cuidado Especial em Viamão",
  description:
    "Na PETBABY, seu pet recebe carinho, cuidado e beleza. Banho, tosa, hidratação e atendimento com busca e entrega em domicílio em Viamão, RS.",
  keywords: [
    "banho e tosa Viamão",
    "pet shop Viamão",
    "tosa em Viamão",
    "banho para cachorro",
    "busca e entrega pet",
    "PETBABY",
  ],
  openGraph: {
    title: "PETBABY | Seu pet merece esse carinho",
    description:
      "Banho, tosa e cuidado especial para seu melhor amigo. Atendimento em Viamão.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
