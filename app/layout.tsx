import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://metodositeexpress.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Método Site Express — Crie e venda sites profissionais com Lovable e Claude",
  description:
    "Site profissional em dias, não semanas. O método completo — comercial e técnico — para quem já entrega sites e quer um processo mais rápido e consistente com Lovable e Claude Code. Por R$ 47,00.",
  keywords: [
    "Método Site Express",
    "criar sites com IA",
    "Lovable",
    "Claude Code",
    "vender sites",
    "freelancer web designer",
  ],
  openGraph: {
    title: "Método Site Express — Crie e venda sites profissionais com Lovable e Claude",
    description:
      "Site profissional em dias, não semanas. O método completo — comercial e técnico — que une Lovable e Claude Code.",
    url: siteUrl,
    siteName: "Método Site Express",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Método Site Express — Crie e venda sites profissionais com Lovable e Claude",
    description:
      "Site profissional em dias, não semanas. O método completo — comercial e técnico — que une Lovable e Claude Code.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white font-body text-near-black antialiased">
        {children}
      </body>
    </html>
  );
}
