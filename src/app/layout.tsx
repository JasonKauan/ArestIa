import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import { ContactAnalytics } from "@/components/ContactAnalytics";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/providers";
import { SITE, whatsappLink } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.brandName} | ${SITE.positioning}`,
    template: `%s | ${SITE.brandName}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.brandName,
    title: `${SITE.brandName} | ${SITE.positioning}`,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#010c22",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // O botão flutuante só existe se o WhatsApp comercial estiver configurado (NEXT_PUBLIC_WHATSAPP_NUMBER).
  const whatsapp = whatsappLink("Olá! Gostaria de conversar com a ArestIA.");

  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-cyan focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-navy"
        >
          Pular para o conteúdo
        </a>
        <Providers>
          <Header />
          {children}
          <Footer />
          {whatsapp && <FloatingWhatsApp href={whatsapp} />}
        </Providers>
        {/* Estatísticas de acesso e desempenho, sem cookies (precisam ser ativadas no painel da Vercel). */}
        <Analytics />
        <ContactAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
