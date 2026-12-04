import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://petbaby.com.br"),
  title: {
    default: "PETBABY | Banho e Tosa em Viamão - RS",
    template: "%s | PETBABY",
  },
  description:
    "Banho, tosa e cuidados especiais para seu pet em Viamão - RS. Atendimento acolhedor, carinho em cada detalhe e opção de busca e entrega em domicílio.",
  keywords: [
    "banho e tosa em Viamão",
    "pet shop em Viamão",
    "tosa em Viamão",
    "banho para cachorro",
    "estética pet",
    "busca e entrega de pets",
  ],
  openGraph: {
    title: "PETBABY | Cuidado e carinho para seu melhor amigo",
    description:
      "Banho, tosa e cuidados especiais em Viamão. Seu pet merece esse carinho!",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#24483d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
