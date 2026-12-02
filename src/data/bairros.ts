// Cidades e bairros atendidos no ABC Paulista (aparecem na seção "Onde atendemos").
export interface Cidade {
  nome: string;
  foco?: boolean;
  bairros: string[];
}

export const cidades: Cidade[] = [
  { nome: 'Santo André', foco: true, bairros: ['Centro', 'Vila Assunção', 'Jardim', 'Vila Bastos', 'Utinga', 'Campestre', 'Parque das Nações'] },
  { nome: 'São Bernardo do Campo', foco: true, bairros: ['Centro', 'Rudge Ramos', 'Jardim do Mar', 'Baeta Neves', 'Nova Petrópolis', 'Planalto', 'Assunção'] },
  { nome: 'São Caetano do Sul', foco: true, bairros: ['Centro', 'Santa Paula', 'Barcelona', 'Santo Antônio', 'Olímpico'] },
  { nome: 'Diadema', bairros: ['Centro', 'Piraporinha', 'Serraria'] },
  { nome: 'Mauá', bairros: ['Centro', 'Vila Bocaina', 'Parque São Vicente'] },
  { nome: 'Ribeirão Pires', bairros: ['Centro', 'Ouro Fino'] },
  { nome: 'Rio Grande da Serra', bairros: ['Centro'] },
];
