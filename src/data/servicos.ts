import type { IconName } from './icons';

export type Categoria = 'Residencial' | 'Automotivo' | 'Comercial';

export interface Servico {
  nome: string;
  categoria: Categoria;
  resumo: string;
  icon: IconName;
  // Foto em public/fotos/<foto>-480.webp e -800.webp (opcional)
  foto?: string;
  // Enquadramento da foto no card (CSS object-position)
  pos?: string;
}

export const categorias: { nome: Categoria; titulo: string; icon: IconName; id: string }[] = [
  { nome: 'Residencial', titulo: 'Chaveiro residencial', icon: 'door', id: 'residencial' },
  { nome: 'Automotivo', titulo: 'Chaveiro automotivo', icon: 'car', id: 'automotivo' },
  { nome: 'Comercial', titulo: 'Chaveiro comercial', icon: 'building', id: 'comercial' },
];

export const servicos: Servico[] = [
  // Residencial
  { categoria: 'Residencial', icon: 'door', foto: 'abertura-de-portas', pos: '45% 50%', nome: 'Abertura de portas', resumo: 'Porta trancada, chave perdida ou esquecida dentro. Abrimos casa, apartamento e comércio no local.' },
  { categoria: 'Residencial', icon: 'key', foto: 'copia-de-chaves', pos: '55% 40%', nome: 'Cópia de chaves', resumo: 'Yale, tetra, gorje, multiponto, cadeado, armário e caixa de correio.' },
  { categoria: 'Residencial', icon: 'cylinder', foto: 'troca-de-miolo', pos: '40% 50%', nome: 'Troca de miolo (segredo)', resumo: 'Mudou de casa ou perdeu a chave? Trocamos o segredo sem trocar a fechadura.' },
  { categoria: 'Residencial', icon: 'lock', foto: 'instalacao-de-fechaduras', pos: '30% 40%', nome: 'Instalação e troca de fechaduras', resumo: 'Fechaduras de porta, tetra, multiponto, trancas, trincos e ferrolhos.' },
  { categoria: 'Residencial', icon: 'shield', foto: 'conserto-de-fechaduras', pos: '60% 55%', nome: 'Conserto de fechaduras', resumo: 'Fechadura emperrada, chave que não gira, lingueta travada ou maçaneta solta.' },
  { categoria: 'Residencial', icon: 'digital', foto: 'fechadura-digital', pos: '30% 35%', nome: 'Fechadura digital', resumo: 'Instalação, configuração de senhas e digitais, e manutenção de fechaduras eletrônicas.' },
  { categoria: 'Residencial', icon: 'broken', foto: 'chave-quebrada', pos: '45% 50%', nome: 'Chave quebrada na fechadura', resumo: 'Retiramos o pedaço preso no miolo e fazemos chave nova.' },
  { categoria: 'Residencial', icon: 'gate', foto: 'fechadura-de-portao', pos: '50% 45%', nome: 'Fechadura de portão e elétrica', resumo: 'Instalação e conserto de fechadura elétrica, de portão e cadeados.' },
  { categoria: 'Residencial', icon: 'safe', foto: 'abertura-de-cofres', pos: '55% 45%', nome: 'Abertura de cofres', resumo: 'Senha esquecida, chave perdida ou cofre eletrônico travado.' },
  // Automotivo
  { categoria: 'Automotivo', icon: 'car', foto: 'abertura-de-carros', pos: '62% 55%', nome: 'Abertura de carros', resumo: 'Chave trancada dentro ou perdida. Abrimos sem quebrar vidro, onde o carro estiver.' },
  { categoria: 'Automotivo', icon: 'keyCar', foto: 'copia-chave-carro', pos: '45% 55%', nome: 'Cópia de chave de carro', resumo: 'Chave simples, gorje (laser), canivete e codificada. Faça sua chave reserva.' },
  { categoria: 'Automotivo', icon: 'chip', foto: 'chave-codificada', pos: '50% 35%', nome: 'Chave codificada (chip)', resumo: 'Codificação de transponder e imobilizador, inclusive com perda de todas as chaves.' },
  { categoria: 'Automotivo', icon: 'remote', foto: 'chave-canivete', pos: '55% 55%', nome: 'Chave canivete e controle', resumo: 'Chave canivete nova, troca de carcaça, conserto de botões e programação.' },
  { categoria: 'Automotivo', icon: 'bolt', foto: 'conserto-de-ignicao', pos: '55% 60%', nome: 'Conserto de ignição', resumo: 'Chave que não gira, volante travado, miolo de ignição gasto ou danificado.' },
  { categoria: 'Automotivo', icon: 'moto', foto: 'chave-de-moto', pos: '45% 45%', nome: 'Chave de moto', resumo: 'Cópia, chave nova em caso de perda, chave com chip, baú e tanque.' },
  // Comercial
  { categoria: 'Comercial', icon: 'building', foto: 'empresas-e-condominios', pos: '60% 40%', nome: 'Empresas e condomínios', resumo: 'Troca de segredo após saída de funcionários, cópias em quantidade e manutenção.' },
  { categoria: 'Comercial', icon: 'store', foto: 'porta-de-enrolar', pos: '50% 30%', nome: 'Porta de enrolar', resumo: 'Abertura e troca de fechaduras e cadeados de porta de aço.' },
  { categoria: 'Comercial', icon: 'lock', foto: 'chave-mestra', pos: '50% 60%', nome: 'Sistema de chave mestra', resumo: 'Cada porta com sua chave e uma chave mestra que abre todas.' },
];

export function servicosDaCategoria(c: Categoria) {
  return servicos.filter((s) => s.categoria === c);
}
