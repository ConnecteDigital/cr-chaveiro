// Dados centrais da empresa. Altere aqui e o site inteiro é atualizado.
import { SITE_URL } from './url.mjs';

// Formato: 55 + DDD + número, só dígitos
const PHONE_DIGITS = '5511977357955';

export const site = {
  name: 'CR Chaveiro',
  url: SITE_URL,
  // Região atendida (usada em títulos e textos)
  regiao: 'ABC Paulista',
  state: 'SP',
  phoneDigits: PHONE_DIGITS,
  // Exibição: (11) 97735-7955
  phoneDisplay: `(${PHONE_DIGITS.slice(2, 4)}) ${PHONE_DIGITS.slice(4, 9)}-${PHONE_DIGITS.slice(9)}`,
  tel: `tel:+${PHONE_DIGITS}`,
  // Horário: comercial na loja + emergências pelo WhatsApp/telefone.
  horario: 'Horário comercial e plantão para emergências',
  // Endereço da loja física. Deixe vazio ('') até o cliente confirmar.
  endereco: {
    rua: '',
    bairro: '',
    cidade: '',
    cep: '',
  },
  description:
    'Chaveiro no ABC Paulista: abertura de portas e carros, cópia de chaves residenciais e automotivas, chave codificada, troca de miolo e fechaduras. Atendemos no local e na loja.',
};

export const DEFAULT_WHATSAPP_MESSAGE = 'Olá! Vim pelo site da CR Chaveiro e preciso de um chaveiro.';

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://api.whatsapp.com/send?phone=${site.phoneDigits}&text=${encodeURIComponent(message)}`;
}

// Contêiner do Google Tag Manager (ex.: 'GTM-XXXXXXX'). Vazio = sem rastreamento instalado.
export const gtmId = '';
