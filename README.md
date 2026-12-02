# CR Chaveiro · site

Site do CR Chaveiro (chaveiro residencial, automotivo e comercial no ABC Paulista). Feito com [Astro](https://astro.build), gera páginas estáticas e é publicado na Vercel.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| WhatsApp/telefone, nome, horário, endereço da loja, GTM | `src/data/site.ts` |
| Domínio | `src/data/url.mjs` (e `public/robots.txt`) |
| Serviços (textos, FAQ, SEO) | `src/data/servicos.ts` |
| Cidades e bairros atendidos | `src/data/bairros.ts` |
| Dicas (blog) | `src/content/blog/*.md` |
| Fotos reais | `fotos/<slug-do-serviço>/` (convertidas no build) |

Cada serviço vira `/servicos/<slug>/`, cada cidade/bairro vira `/chaveiro-em-<slug>/` e cada dica vira `/blog/<arquivo>/`.
