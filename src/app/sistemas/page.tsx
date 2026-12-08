import { FinalCTA } from "@/components/home/FinalCTA";
import { ProductExample } from "@/components/products/ProductExample";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { PRODUCTS } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";
import { SHOWCASE_LIST } from "@/lib/showcase";

export const metadata = pageMetadata({
  title: "Sistemas no ar",
  description:
    "Sistemas desenvolvidos pela ArestIA que já estão funcionando: gestão para empresas de impressão 3D (Print3D) e agendamento pelo WhatsApp (Chadbot).",
  path: "/sistemas",
});

export default function SistemasPage() {
  return (
    <main id="conteudo" tabIndex={-1} className="flex-1">
      <Section flush className="overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-10 size-[40rem] rounded-full bg-royal/20 blur-[130px]"
        />
        <Container className="relative pb-24 pt-36 lg:pb-32 lg:pt-44">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>Sistemas no ar</Eyebrow>
            </Reveal>
            <Reveal delay={0.1} className="mt-6">
              <Heading as="h1" level="h1" className="text-balance">
                Sistemas que já estão funcionando.
              </Heading>
            </Reveal>
            <Reveal delay={0.2} className="mt-7">
              <Text size="lead">
                Além das soluções, a ArestIA desenvolve sistemas sob medida. Estes já estão no ar e
                mostram, na prática, como uma necessidade de negócio vira um produto que as pessoas
                usam.
              </Text>
            </Reveal>
          </div>

          <div className="mt-20">
            {SHOWCASE_LIST.map((item, i) => {
              const product = PRODUCTS.find((p) => p.slug === item.slug);
              return (
                <ProductExample
                  key={item.slug}
                  example={item}
                  headingAs="h2"
                  className={i === 0 ? "mt-0 border-t-0 pt-0" : undefined}
                  solution={product ? { href: product.href, name: product.name } : undefined}
                />
              );
            })}
          </div>
        </Container>
      </Section>
      <FinalCTA />
    </main>
  );
}