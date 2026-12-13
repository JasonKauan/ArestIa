# Auditoria da home e navegação da ArestIA Tech

Avaliação técnica do Impeccable em ambiente de desenvolvimento. O escopo visual cobre a primeira dobra. A revisão do menu inclui o código dos estados aberto e fechado.

| Dimensão | Pontos | Evidência |
| --- | ---: | --- |
| Acessibilidade | 3/4 | Foco visível, links com nomes acessíveis e suporte a movimento reduzido. Falta percorrer o menu com teclado e leitor de tela. |
| Desempenho | 3/4 | Imagens decorativas usam carregamento sob demanda. O título anima o desfoque por palavra. Sem medição de produção. |
| Identidade visual | 4/4 | Paleta, símbolo, fontes e hierarquia de ações seguem DESIGN.md. |
| Responsividade | 3/4 | Atalhos alinhados em 390, 768, 1024 e 1440 px. Em 768 × 1024 há espaço amplo acima do título. Toque físico pendente. |
| Implementação | 3/4 | TypeScript, ESLint dos arquivos alterados e detector do Impeccable passaram. Aviso de hidratação durante as capturas. |
| **Total** | **16/20** | Avaliação qualitativa, sem certificação de conformidade. |

## Resultados e prioridades

Nenhum bloqueio crítico observado. As três âncoras das soluções existem no HTML. A página de solicitação de demonstração respondeu HTTP 200. O envio do formulário ficou fora do teste.

1. **P2 — Hidratação.** Durante as capturas, o React encontrou `loading="eager"` nas imagens decorativas de Manifesto e FinalCTA. O HTML recebido diretamente e o React indicam `lazy`. Reproduzir em navegador sem instrumentação antes de alterar os componentes. A causa permanece aberta.
2. **P3 — Leitura inicial.** Em telas largas, as primeiras capturas mostram o fim do título ainda desfocado. Avaliar reduzir a duração de `hero-word-in` em `src/app/globals.css` se o efeito atrasar a leitura.

## Verificação complementar

Percorrer o menu com Tab e Shift+Tab, fechar com Escape e confirmar o retorno do foco. Testar o diálogo em tela de toque e conferir o título com movimento reduzido. Medir o carregamento em produção antes de concluir sobre desempenho.
