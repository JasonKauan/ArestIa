# Padrões visuais da ArestIA Tech

A fonte da paleta é [src/app/globals.css](src/app/globals.css). Em alterações de UI, confira primeiro como o componente vizinho usa esses tokens.

| Token | Cor | Uso no site |
| --- | --- | --- |
| `navy` | `#010C22` | Fundo principal escuro e texto em superfícies claras |
| `navy-soft` | `#07163A` | Superfície escura de apoio, como a seção de ERP |
| `royal` | `#123FA4` | Destaques em superfícies claras e brilhos difusos nas escuras |
| `cyan` | `#3CEBFF` | Ação principal, foco e pequenos destaques em fundo escuro |
| `mist` | `#F8FAFC` | Texto em fundo escuro e superfície das seções claras |

## Composição

- Use `Section` e `Container` para tom, largura, margens e ritmo vertical. O hero começa em `navy` e leva ao Lab. O manifesto encerra a parte de apresentação dos produtos antes das seções institucionais.
- Use `Heading`, `Text` e `Eyebrow` para manter a escala de Geist e Geist Mono. Separe nível semântico de tamanho visual pelos atributos `as` e `level`.
- Use `Button` para CTAs. O primário é ciano com texto marinho. O secundário herda o tom do texto e usa contorno. Prefira um link discreto para ações contextuais.
- Use bordas suaves com os tokens do próprio fundo. O manifesto e os diferenciais usam linhas em `border-navy/15`. No escuro, use variações como `border-mist/15`.
- Antes de introduzir uma seção, procure onde o conteúdo cabe na composição existente. Associe os exemplos reais à solução correspondente e reaproveite as demonstrações interativas. Inclua capturas reais apenas quando houver imagens do produto.
- Confira ordem de leitura, contraste, foco de teclado e largura em celular e desktop. Preserve o suporte à preferência de movimento reduzido.
- Concentre movimento no título, no manifesto e nas demonstrações. Use a animação CSS de `Reveal` na primeira dobra, entradas laterais curtas ao rolar e parallax apenas como melhoria progressiva em telas grandes.
- No hero, mantenha a grade e a iluminação azul do fundo. Use o símbolo da ArestIA e suas conexões animadas como ponto focal, com espaço entre a composição e o texto. A direção com prisma metálico foi descartada.

## Revisão de frontend

- Use `frontend-design` para definir a composição e `design-taste-frontend` para revisar alinhamento, hierarquia e clareza dos caminhos da página. Use a paleta e as decisões deste arquivo como referência para a ArestIA Tech.
- Na home, comece com o símbolo da marca e apresente as soluções em três cards estáticos. Mantenha as demonstrações interativas exclusivamente em `/sistemas`. Cada card e página de produto deve levar à demonstração correspondente no Lab.
- Revise o preview em 390, 768, 1024 e 1440 px quando a mudança afetar o layout. Confira o foco dos links, a preferência por movimento reduzido e a ausência de rolagem horizontal.
