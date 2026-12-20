# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recrutadores e líderes técnicos avaliando Raphael Elias para uma vaga de desenvolvimento. Público secundário: empresas que procuram quem desenvolva um aplicativo.

## Product Purpose

Apresentar o perfil profissional, a trajetória e os meios de contato de Raphael Elias para apoiar oportunidades de emprego e projetos para empresas.

## Operating Context

O portfólio profissional fica em raphaelelias.dev. O catálogo de apps está publicado em apps.raphaelelias.dev, conforme confirmado pelo usuário.

## Capabilities and Constraints

- A página não detalha projetos: a seção Projetos descreve o trabalho em poucas linhas e leva ao catálogo; o MaqControl (em desenvolvimento) é citado em uma frase, com link. O catálogo não deve ser duplicado.
- Estrutura confirmada (redesign de 20/12/2026): início, projetos, trajetória, sobre e tecnologias, blog e contato, em faixas alternadas brancas e pretas. O blog (Rapha Codes) é uma seção própria, separada dos projetos.
- Preservar os conteúdos factuais e os serviços existentes que continuarem pertinentes.
- O usuário confirmou que não possui experiência profissional formal. Também confirmou que desenvolve SaaS por conta própria, a caminho da produção, e oferece serviços de criação de aplicativos para empresas. Não citar clientes, números de usuários ou resultados sem confirmação. A seção se chama Trajetória e apresenta a atuação atual, a formação e a prática de desenvolvimento, sem sugerir vínculos empregatícios. Datas e marcos específicos precisam ser confirmados antes da publicação. A antiga Timeline de repositórios foi substituída pela trajetória nesta implementação.
- A apresentação e a navegação oferecem acesso ao catálogo publicado, em nova aba.

## Brand Commitments

Portfólio minimalista: só branco e preto, sem cor de destaque e sem alternância de tema; apenas fontes sans-serif (pelo menos três). Usar apple-design para a precisão de feedback e movimento. Manter hierarquia tipográfica e acessibilidade.

## Evidence on Hand

- Projetos: src/components/layout/projects.tsx, com o catálogo e o MaqControl (https://maq-control.vercel.app). A demonstração interativa e a seção de destaque foram removidas. O repositório é privado por decisão do usuário e não deve ser citado com link.
- Apresentação: src/components/layout/About.tsx. Formação: src/components/layout/Timeline.tsx.
- Tecnologias: src/data/index.ts e src/components/layout/Skills.tsx.
- Artigos: src/components/layout/Blog.tsx e src/services/getBlogPosts.ts.
- Contato: src/components/layout/Contact.tsx.
- A antiga listagem de repositórios foi retirada da página principal. src/components/layout/Timeline.tsx agora apresenta a trajetória; src/services/getPinnedRepos.ts permanece sem uso nessa página.

## Product Principles

- Tornar o perfil profissional compreensível em uma leitura rápida.
- Sustentar a trajetória com fatos verificáveis, sem inventar resultados ou vínculos.
- Mostrar um app como prova do trabalho e concentrar os demais no catálogo próprio, com acesso evidente pelo portfólio.
- Facilitar o contato e a avaliação técnica.
