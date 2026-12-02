// Cidades e bairros atendidos no ABC Paulista. Cada item gera /chaveiro-em-<slug>/.
export type Cidade =
  | 'Santo André'
  | 'São Bernardo do Campo'
  | 'São Caetano do Sul'
  | 'Diadema'
  | 'Mauá'
  | 'Ribeirão Pires'
  | 'Rio Grande da Serra';

export interface Bairro {
  slug: string;
  nome: string;
  cidade: Cidade;
  // true quando a página é da cidade inteira (e não de um bairro)
  ehCidade?: boolean;
  // Texto exclusivo da página para não repetir conteúdo entre páginas
  sobre: string;
  vizinhos: string[];
}

// Cidades em foco aparecem primeiro e com destaque
export const cidadesPrioritarias: Cidade[] = ['Santo André', 'São Bernardo do Campo', 'São Caetano do Sul'];
export const ordemCidades: Cidade[] = [
  'Santo André',
  'São Bernardo do Campo',
  'São Caetano do Sul',
  'Diadema',
  'Mauá',
  'Ribeirão Pires',
  'Rio Grande da Serra',
];

export const bairros: Bairro[] = [
  // Santo André
  {
    slug: 'santo-andre',
    nome: 'Santo André',
    cidade: 'Santo André',
    ehCidade: true,
    sobre:
      'Santo André tem de tudo: o centro comercial movimentado, bairros residenciais de casas e sobrados, prédios novos e áreas industriais. Atendemos abertura de portas e carros, cópia de chaves, troca de miolo e chave codificada em toda a cidade.',
    vizinhos: ['São Bernardo do Campo', 'São Caetano do Sul', 'Mauá'],
  },
  {
    slug: 'centro-de-santo-andre',
    nome: 'Centro de Santo André',
    cidade: 'Santo André',
    sobre:
      'O Centro de Santo André, com o calçadão da Rua Coronel Oliveira Lima e o entorno do Paço Municipal, concentra lojas, escritórios e prédios residenciais. Por aqui são comuns chamados de porta de enrolar, chave mestra para salas comerciais e abertura de apartamentos.',
    vizinhos: ['Vila Assunção', 'Vila Bastos', 'Casa Branca', 'Jardim'],
  },
  {
    slug: 'vila-assuncao',
    nome: 'Vila Assunção',
    cidade: 'Santo André',
    sobre:
      'A Vila Assunção é um bairro residencial de casas amplas e ruas arborizadas. Os pedidos mais comuns são troca de miolo e de fechaduras de portão, instalação de fechadura digital e trancas de segurança para a porta de entrada.',
    vizinhos: ['Centro de Santo André', 'Jardim Bela Vista', 'Campestre'],
  },
  {
    slug: 'utinga',
    nome: 'Utinga',
    cidade: 'Santo André',
    sobre:
      'Utinga fica na divisa com São Caetano do Sul e mistura casas, comércio de bairro e galpões. Atendemos residências e empresas com cópias de chaves, conserto de fechaduras e abertura de portas de enrolar.',
    vizinhos: ['Santa Teresinha', 'Parque das Nações', 'Barcelona'],
  },

  // São Bernardo do Campo
  {
    slug: 'sao-bernardo-do-campo',
    nome: 'São Bernardo do Campo',
    cidade: 'São Bernardo do Campo',
    ehCidade: true,
    sobre:
      'São Bernardo do Campo é a maior cidade do ABC, com bairros residenciais, muitos condomínios e grande movimento de carros pela Via Anchieta. O chaveiro automotivo é bastante chamado aqui, além de abertura de portas e troca de fechaduras.',
    vizinhos: ['Santo André', 'Diadema', 'São Caetano do Sul'],
  },
  {
    slug: 'centro-de-sao-bernardo',
    nome: 'Centro de São Bernardo',
    cidade: 'São Bernardo do Campo',
    sobre:
      'O Centro de São Bernardo reúne a Rua Marechal Deodoro, comércio de rua, escritórios e prédios residenciais. Atendemos lojas, salas comerciais e apartamentos com abertura de portas, troca de segredo e cópias de chaves.',
    vizinhos: ['Jardim do Mar', 'Nova Petrópolis', 'Baeta Neves', 'Rudge Ramos'],
  },
  {
    slug: 'rudge-ramos',
    nome: 'Rudge Ramos',
    cidade: 'São Bernardo do Campo',
    sobre:
      'Rudge Ramos fica perto da divisa com São Paulo e da Via Anchieta, com muitos prédios, comércio e movimento de estudantes. São comuns chamados de abertura de apartamento, chave reserva de carro e troca de miolo após mudança.',
    vizinhos: ['Centro de São Bernardo', 'Jardim do Mar', 'Taboão'],
  },
  {
    slug: 'jardim-do-mar',
    nome: 'Jardim do Mar',
    cidade: 'São Bernardo do Campo',
    sobre:
      'O Jardim do Mar é um bairro de prédios residenciais e comércio ao redor da Avenida Kennedy. Atendemos condomínios e moradores com abertura de portas, fechadura digital e cópias de chaves tetra e multiponto.',
    vizinhos: ['Centro de São Bernardo', 'Rudge Ramos', 'Nova Petrópolis'],
  },
  {
    slug: 'baeta-neves',
    nome: 'Baeta Neves',
    cidade: 'São Bernardo do Campo',
    sobre:
      'Baeta Neves é um bairro residencial tradicional de São Bernardo, com casas, sobrados e comércio de bairro. Os pedidos mais comuns são troca de fechadura de portão, conserto de fechaduras e abertura de carros.',
    vizinhos: ['Centro de São Bernardo', 'Planalto', 'Ferrazópolis'],
  },

  // São Caetano do Sul
  {
    slug: 'sao-caetano-do-sul',
    nome: 'São Caetano do Sul',
    cidade: 'São Caetano do Sul',
    ehCidade: true,
    sobre:
      'São Caetano do Sul é compacta e bem urbanizada, com muitos prédios residenciais e casas. Por ser uma cidade pequena, conseguimos atender todos os bairros, de Santa Paula ao Barcelona, com abertura de portas, chaves e fechaduras.',
    vizinhos: ['Santo André', 'São Bernardo do Campo'],
  },
  {
    slug: 'santa-paula',
    nome: 'Santa Paula',
    cidade: 'São Caetano do Sul',
    sobre:
      'Santa Paula é um dos bairros mais residenciais de São Caetano, com prédios e casas próximos ao comércio da Rua Manoel Coelho. Atendemos abertura de apartamentos, troca de miolo e instalação de fechadura digital.',
    vizinhos: ['Centro de São Caetano', 'Santo Antônio', 'Barcelona'],
  },
  {
    slug: 'barcelona',
    nome: 'Barcelona',
    cidade: 'São Caetano do Sul',
    sobre:
      'O Barcelona fica na divisa com Santo André e reúne casas, prédios e comércio de bairro. Atendemos cópias de chaves, conserto de fechaduras e abertura de carros e de portas.',
    vizinhos: ['Santa Paula', 'Utinga', 'Olímpico'],
  },

  // Demais cidades
  {
    slug: 'diadema',
    nome: 'Diadema',
    cidade: 'Diadema',
    ehCidade: true,
    sobre:
      'Diadema tem bairros residenciais densos, muito comércio e indústrias. Atendemos residências, lojas e empresas com abertura de portas, porta de enrolar, troca de miolo e chave de carro e moto.',
    vizinhos: ['São Bernardo do Campo', 'Centro de Diadema', 'Piraporinha'],
  },
  {
    slug: 'maua',
    nome: 'Mauá',
    cidade: 'Mauá',
    ehCidade: true,
    sobre:
      'Mauá tem bairros residenciais de casas e sobrados e um centro comercial movimentado. Os pedidos mais comuns são abertura de portas, troca de fechaduras de portão e cópias de chaves.',
    vizinhos: ['Santo André', 'Ribeirão Pires'],
  },
  {
    slug: 'ribeirao-pires',
    nome: 'Ribeirão Pires',
    cidade: 'Ribeirão Pires',
    ehCidade: true,
    sobre:
      'Ribeirão Pires é uma cidade de casas, chácaras e comércio de centro. Atendemos troca de fechaduras e cadeados de portão, abertura de portas e chaves de carro.',
    vizinhos: ['Mauá', 'Rio Grande da Serra', 'Santo André'],
  },
  {
    slug: 'rio-grande-da-serra',
    nome: 'Rio Grande da Serra',
    cidade: 'Rio Grande da Serra',
    ehCidade: true,
    sobre:
      'Rio Grande da Serra é a menor cidade do ABC, com perfil residencial. Atendemos abertura de portas, troca de miolo, fechaduras de portão e chaves automotivas.',
    vizinhos: ['Ribeirão Pires', 'Mauá'],
  },
];

export function bairroPath(b: Bairro) {
  return `/chaveiro-em-${b.slug}/`;
}

export function bairrosPorCidade() {
  return ordemCidades
    .map((cidade) => ({ cidade, bairros: bairros.filter((b) => b.cidade === cidade) }))
    .filter((g) => g.bairros.length > 0);
}

// "em Santo André" / "no Centro de Santo André" / "no bairro Rudge Ramos"
export function local(b: Bairro) {
  if (b.ehCidade) return `em ${b.nome}`;
  if (b.nome.startsWith('Centro')) return `no ${b.nome}`;
  return `no bairro ${b.nome}`;
}
