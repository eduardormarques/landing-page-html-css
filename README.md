# Landing Page Pessoal (HTML/CSS)

> Projeto de estudo de [Eduardo Rodrigues Marques](https://github.com/eduardormarques), em transição do suporte técnico para o desenvolvimento de software.

## O que é
Página de apresentação profissional responsiva, feita só com **HTML e CSS** (sem frameworks e sem JavaScript): sobre, competências, projetos de estudo e contato. O layout se adapta de telas de computador para celular.

## Por que criei
Para praticar HTML semântico e CSS responsivo construindo algo útil de verdade: a página que apresenta meu perfil para recrutadores, com links para meus projetos e contatos.

## Tecnologias
- HTML5 semântico (`header`, `nav`, `main`, `section`, `footer`)
- CSS3 com flexbox, grid e media queries
- Acessibilidade básica: skip link, navegação rotulada, foco visível
- Testes de estrutura com `node:test` (Node, sem dependências)

## Como ver
Abra o arquivo `index.html` no navegador e redimensione a janela para ver o layout se adaptar.

## Como testar
```bash
node --test "tests/*.test.js"
```
São 6 testes verificando idioma, viewport, seções, links reais de contato, responsividade no CSS e acessibilidade básica.

## Estrutura de pastas
```
landing-page-html-css/
├── index.html
├── assets/
│   └── css/
│       └── style.css
├── tests/
│   └── estrutura.test.js
└── README.md
```

## O que aprendi
Estrutura semântica, layout flexível, responsividade com media queries e organização de estilos em pastas.

## Próximos passos
- Publicar com GitHub Pages.
- Adicionar modo escuro com `prefers-color-scheme`.

## Autor
**Eduardo Rodrigues Marques** — Brasília, DF ·
[GitHub](https://github.com/eduardormarques) ·
[LinkedIn](https://www.linkedin.com/in/eduardo-rodrigues-921935234) ·
eduardowork022381@gmail.com
