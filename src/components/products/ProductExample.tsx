import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Demo3D } from "@/components/home/demos/Demo3D";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Text } from "@/components/ui/Typography";
import type { ShowcaseExample } from "@/lib/showcase";
import { cn } from "@/lib/utils";

/** Bloco "Exemplo no ar": um sistema real da ArestIA, com link e (se houver) prints em moldura 3D. */
type ProductExampleProps = {
  example: ShowcaseExample;
  className?: string;
  /** Se informado, mostra um link para a página da solução a que o sistema pertence. */
  solution?: { href: string; name: string };
  /** Nível do título com o nome do sistema (h3 dentro de uma seção; h2 quando vem logo abaixo do h1). */
  headingAs?: "h2" | "h3";
};

export function ProductExample({ example, className, solution, headingAs: Title = "h3" }: ProductExampleProps) {
  const shot = example.screenshots[0];

  return (
    <Reveal inView className={cn("mt-24 border-t border-mist/15 pt-14", className)}>
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Eyebrow>Exemplo no ar</Eyebrow>
          <Title className="mt-5 text-4xl font-semibold tracking-tight">{example.name}</Title>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-mist/55">
            {example.tagline}
          </p>
          <Text className="mt-6">{example.description}</Text>

          {example.features.length > 0 && (
            <ul className="mt-6 space-y-2.5">
              {example.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm leading-snug text-mist/80">
                  <span className="mt-[0.5rem] h-px w-4 shrink-0 bg-cyan" />
                  {feature}
                </li>
              ))}
            </ul>
          )}

          <Button href={example.url} variant="secondary" className="mt-8">
            Abrir {example.name} ao vivo
            <ArrowUpRight className="size-4" aria-hidden />
          </Button>
          <p className="mt-4 text-[13px] text-mist/55">Abre o sistema real em uma nova aba.</p>
          {solution && (
            <p className="mt-6 text-sm text-mist/65">
              Faz parte da solução{" "}
              <Link href={solution.href} className="text-mist underline underline-offset-4 transition-colors hover:text-cyan">
                {solution.name}
              </Link>
              .
            </p>
          )}
        </div>

        <div className="lg:col-span-7">
          {shot ? (
            <Demo3D baseY={-6} range={4}>
              <div className="overflow-hidden rounded-2xl border border-mist/10">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </Demo3D>
          ) : (
            <a
              href={example.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-3xl border border-mist/15 bg-gradient-to-br from-mist/[0.08] to-transparent"
            >
              <span
                aria-hidden
                className="absolute select-none text-[clamp(4rem,12vw,9rem)] font-semibold tracking-tighter text-mist/[0.06]"
              >
                {example.name}
              </span>
              <span className="relative inline-flex items-center gap-2 rounded-full border border-mist/25 bg-navy/60 px-6 py-3 text-sm font-medium backdrop-blur transition-colors duration-300 group-hover:border-cyan group-hover:text-cyan">
                Ver {example.name} ao vivo
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}