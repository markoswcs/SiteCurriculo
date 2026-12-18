# Markos Winycius — Portfólio

Site pessoal de **Markos Winycius**, engenheiro de software, com projetos, competências, formação e formas de contato em uma experiência visual interativa.

![Prévia do portfólio](public/img/markos-foto-900.webp)

## Destaques

- Preloader, cursor customizado, botões magnéticos e revelações de texto com GSAP + ScrollTrigger e rolagem suave com Lenis.
- Cards de projeto empilhados em molduras de navegador e celular, com parallax e inclinação 3D.
- Galeria de prints por projeto (setas, teclado, arrastar no celular e miniaturas); projetos privados mostram as telas sem link de repositório.
- Imagens em WebP responsivo (srcset), com originais em `design/originais`.
- Seções de criatividade, competências, formação e contato.
- Layout responsivo para desktop e dispositivos móveis.
- Interface criada com React e Vite.

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| React | Interface do site |
| Vite | Ambiente de desenvolvimento e build |
| GSAP + ScrollTrigger | Animações e interações por rolagem |
| Lenis | Rolagem suave |
| CSS | Identidade visual, responsividade e efeitos |

## Executar localmente

```bash
npm install
npm run dev
```

O Vite exibirá o endereço local para abrir o projeto no navegador.

## Build de produção

```bash
npm run build
```

Os arquivos otimizados serão gerados em `dist/`.

## Contato

- [LinkedIn](https://www.linkedin.com/in/markos-winycius-cavalcante-santos-7786933b8/)
- [GitHub](https://github.com/markoswcs)
- [Instagram](https://www.instagram.com/markoswcs/)

---

Feito por Markos Winycius.

## Imagens

Os originais ficam em `design/originais/` (fora do build); os prints das galerias ficam em `design/originais/galeria/` e viram `public/img/g/`. Para regenerar as versões WebP otimizadas em `public/img/`:

```bash
npm run images
```
