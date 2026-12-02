# CR Chaveiro · site (página única)

Site de página única do CR Chaveiro (chaveiro residencial, automotivo e comercial no ABC Paulista). Feito com [Astro](https://astro.build), gera HTML estático e é publicado na Vercel.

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
| Serviços | `src/data/servicos.ts` |
| Cidades e bairros | `src/data/bairros.ts` |
| Textos da página e perguntas frequentes | `src/pages/index.astro` |
