import { SITE, SOCIAL } from "@/lib/constants";
import type { Metadata } from "next";
import { Differentials } from "@/components/home/Differentials";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Segments } from "@/components/home/Segments";
import { Solutions } from "@/components/home/Solutions";
import { Technology } from "@/components/home/Technology";
import { TermsMarquee } from "@/components/home/TermsMarquee";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  // Dados estruturados da empresa (SEO). Só inclui redes sociais que estiverem configuradas.
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    alternateName: SITE.brandName,
    url: SITE.url,
    logo: `${SITE.url}/brand/arestia-logo.svg`,
    slogan: SITE.slogan,
    description: SITE.description,
    sameAs: [SOCIAL.linkedin, SOCIAL.instagram].filter(Boolean),
  };
  const websiteLd = {
    "@type": "WebSite",
    name: SITE.brandName,
    alternateName: SITE.shortName,
    url: new URL("/", SITE.url).href,
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [organizationLd, websiteLd],
  };

  return (
    <main id="conteudo" tabIndex={-1} className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <TermsMarquee />
      <Solutions />
      <Manifesto />
      <Technology />
      <Segments />
      <Differentials />
      <FinalCTA />
    </main>
  );
}
