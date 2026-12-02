/**
 * Sistemas reais da ArestIA que já estão no ar, mostrados como exemplo nas páginas de produto.
 *
 * Para exibir prints (capturas de tela) dentro de uma moldura 3D, coloque as imagens em
 * public/showcase/ e liste aqui em `screenshots`, por exemplo:
 *   screenshots: [{ src: "/showcase/print3d-painel.png", alt: "Painel do Print3D com ..." }]
 * Use capturas na proporção ~16:10 (ex.: 1600x1000). Sem imagens, a página mostra um cartão
 * com link para o sistema ao vivo.
 */

export type ShowcaseExample = {
  name: string;
  tagline: string;
  description: string;
  url: string;
  features: string[];
  screenshots: { src: string; alt: string }[];
};

export const SHOWCASE: Record<string, ShowcaseExample> = {
  "chatbot-whatsapp": {
    name: "Chadbot",
    tagline: "Agendamento pelo WhatsApp",
    description:
      "Um produto no ar que atende os clientes no WhatsApp, mostra os horários livres e marca o agendamento sozinho.",
    url: "https://bot-wtts-frontend.vercel.app/",
    features: [
      "Responde e agenda 24 horas por dia",
      "Lembretes automáticos para o cliente",
      "Cancelamento e remarcação pelo WhatsApp",
      "Vários profissionais, cada um com a sua agenda",
    ],
    screenshots: [],
  },
  erp: {
    name: "Print3D",
    tagline: "Gestão para empresas de impressão 3D",
    description:
      "Um sistema de gestão empresarial no ar, desenvolvido para a rotina de empresas de impressão 3D.",
    url: "https://print3d-lyart.vercel.app/",
    features: [],
    screenshots: [],
  },
};

/** Todos os sistemas de exemplo, em ordem, com o slug da solução a que pertencem (usado na página /sistemas). */
export const SHOWCASE_LIST = Object.entries(SHOWCASE).map(([slug, example]) => ({ slug, ...example }));