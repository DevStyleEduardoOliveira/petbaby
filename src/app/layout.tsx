import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PETBABY | Banho e Tosa em Viamão",
    template: "%s | PETBABY",
  },
  description:
    "Cuidado, carinho e bem-estar para seu pet. Conheça os serviços de banho e tosa da PETBABY em Viamão. Consulte atendimento com busca e entrega em domicílio.",
  applicationName: "PETBABY",
  keywords: [
    "banho e tosa em Viamão",
    "pet shop Viamão",
    "banho para cachorro",
    "tosa para cachorro",
    "PETBABY",
  ],
  openGraph: {
    title: "PETBABY | Carinho em cada cuidado",
    description:
      "Banho, tosa e cuidado especial para seu melhor amigo em Viamão.",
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
  themeColor: "#173d32",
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
