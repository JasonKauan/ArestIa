import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { whatsappLink } from "@/lib/constants";

import { ContactOrbit } from "./ContactOrbit";

export function FinalCTA() {
  // Usa o WhatsApp comercial se estiver configurado; senão leva ao formulário de contato.
  const href =
    whatsappLink("Olá! Gostaria de conversar com a ArestIA sobre uma solução para o meu negócio.") ??
    "/contato";

  return (
    <Section id="vamos-conversar" className="isolate overflow-hidden bg-royal">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_32%_85%,rgb(60_235_255/0.19),transparent_65%)]" />
      <ContactOrbit />

      <Container className="relative">
        <Reveal inView>
          <Eyebrow>Vamos conversar</Eyebrow>
        </Reveal>
        <Reveal inView delay={0.08} className="mt-6">
          <Heading as="h2" level="display" className="max-w-4xl text-balance lg:max-w-[65%]">
            Seu próximo avanço começa com uma boa ideia.
          </Heading>
        </Reveal>
        <Reveal inView delay={0.16} className="mt-8">
          <Text size="lead" className="max-w-xl text-mist opacity-80">
            Vamos entender os desafios do seu negócio e construir uma solução tecnológica
            adequada à sua realidade.
          </Text>
        </Reveal>
        <Reveal inView delay={0.24} className="mt-10">
          <Button href={href} size="lg" className="w-full hover:shadow-[0_0_36px_#3cebff66] focus-visible:shadow-[0_0_36px_#3cebff66] sm:w-auto">
            Converse com a ArestIA
            <ArrowRight
              className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
              aria-hidden
            />
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}
