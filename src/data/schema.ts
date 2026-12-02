import { site } from './site';
import { bairros, ordemCidades } from './bairros';
import type { Faq, Servico } from './servicos';

const businessId = `${site.url}/#empresa`;

export function localBusinessSchema() {
  const e = site.endereco;
  return {
    '@context': 'https://schema.org',
    '@type': 'Locksmith',
    '@id': businessId,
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
    areaServed: [
      ...ordemCidades.map((c) => ({ '@type': 'City', name: `${c} - SP` })),
      ...bairros.filter((b) => !b.ehCidade).map((b) => ({ '@type': 'Place', name: `${b.nome}, ${b.cidade} - SP` })),
    ],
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

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site.url).href,
    })),
  };
}

export function serviceSchema(s: Servico, area = site.regiao) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.nome,
    serviceType: s.keyword,
    description: s.metaDescription,
    provider: { '@id': businessId },
    areaServed: { '@type': 'Place', name: area },
  };
}
