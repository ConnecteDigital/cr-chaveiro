import { site } from './site';
import { cidades } from './bairros';
import { servicos } from './servicos';

export interface Faq {
  q: string;
  a: string;
}

export function localBusinessSchema() {
  const e = site.endereco;
  return {
    '@context': 'https://schema.org',
    '@type': 'Locksmith',
    '@id': `${site.url}/#empresa`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.svg`,
    image: `${site.url}/og.png`,
    telephone: `+${site.phoneDigits}`,
    description: site.description,
    priceRange: '$$',
    // Endereço completo só aparece quando preenchido em src/data/site.ts
    address: {
      '@type': 'PostalAddress',
      ...(e.rua && { streetAddress: e.rua }),
      ...(e.cidade && { addressLocality: e.cidade }),
      ...(e.cep && { postalCode: e.cep }),
      addressRegion: site.state,
      addressCountry: 'BR',
    },
    areaServed: cidades.map((c) => ({ '@type': 'City', name: `${c.nome} - SP` })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de chaveiro',
      itemListElement: servicos.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.nome, description: s.resumo },
      })),
    },
  };
}

export function faqSchema(faq: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
