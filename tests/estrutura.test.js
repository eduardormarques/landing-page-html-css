const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const raiz = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
const css = fs.readFileSync(path.join(raiz, "assets/css/style.css"), "utf8");

test("página declara idioma pt-BR e viewport responsivo", () => {
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /name="viewport"/);
});

test("página tem título, descrição e seções principais", () => {
  assert.match(html, /<title>Eduardo.+<\/title>/);
  assert.match(html, /name="description"/);
  for (const id of ["sobre", "competencias", "projetos", "contato"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test("links de contato e projetos apontam para os perfis reais", () => {
  assert.match(html, /github\.com\/eduardormarques/);
  assert.match(html, /linkedin\.com\/in\/eduardo-rodrigues-921935234/);
  assert.match(html, /mailto:eduardowork022381@gmail\.com/);
});

test("não publica telefone", () => {
  assert.doesNotMatch(html, /\(\d{2}\)\s?9?\d{4}-?\d{4}/);
});

test("CSS é responsivo (media query) e o arquivo referenciado existe", () => {
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(html, /href="assets\/css\/style\.css"/);
});

test("acessibilidade básica: skip link e navegação rotulada", () => {
  assert.match(html, /class="skip-link"/);
  assert.match(html, /aria-label="Navegação principal"/);
});
