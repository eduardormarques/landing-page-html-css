# Minha landing page

Página pessoal feita só com HTML e CSS. Nada de JavaScript, nada de framework. Eu queria provar para mim mesmo que consigo montar um layout responsivo decente com flexbox, grid e media query, sem esconder atrás de biblioteca.

Ela tem sobre, competências, projetos e contato, e se adapta bem do monitor para o celular. Também cuidei de uns detalhes de acessibilidade que costumam passar batido: link para pular direto ao conteúdo, navegação rotulada para leitor de tela e foco visível quando você navega pelo teclado.

Hoje meu portfólio principal mora em [eduardormarques.github.io](https://eduardormarques.github.io/). Esta página continua aqui como registro do exercício e porque o código dela é um bom exemplo de HTML semântico simples.

## Vendo a página

Abra o `index.html` e redimensione a janela. O layout de cards vira uma coluna só em telas estreitas.

## Testes

```bash
node --test "tests/*.test.js"
```

São 6 testes de estrutura: idioma e viewport declarados, seções presentes, links apontando para os perfis certos, regra responsiva no CSS e uma garantia de que meu telefone não foi publicado sem querer.

## Estrutura

```
index.html
assets/css/style.css
tests/estrutura.test.js
```

## Se eu mexer de novo

Modo escuro respeitando o `prefers-color-scheme` do sistema. É o tipo de coisa pequena que melhora a página sem virar outro projeto.

---

Eduardo Rodrigues Marques · [Portfólio](https://eduardormarques.github.io/) · [LinkedIn](https://www.linkedin.com/in/eduardo-rodrigues-921935234)
