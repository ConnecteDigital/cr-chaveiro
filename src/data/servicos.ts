import type { IconName } from './icons';

export interface Faq {
  q: string;
  a: string;
}

export type Categoria = 'Residencial' | 'Automotivo' | 'Comercial';

export interface Servico {
  slug: string;
  nome: string;
  categoria: Categoria;
  // Palavra-chave principal da página (usada no H1 e no title)
  keyword: string;
  resumo: string;
  metaDescription: string;
  icon: IconName;
  intro: string[];
  sinais: string[];
  comoFazemos: string[];
  faq: Faq[];
  destaque?: boolean;
}

export const categorias: Categoria[] = ['Residencial', 'Automotivo', 'Comercial'];

export const servicos: Servico[] = [
  // ───────────── RESIDENCIAL ─────────────
  {
    slug: 'abertura-de-portas',
    nome: 'Abertura de Portas',
    categoria: 'Residencial',
    keyword: 'Abertura de portas no ABC Paulista',
    resumo: 'Ficou trancado do lado de fora? Abrimos portas de casa, apartamento e comércio no local.',
    metaDescription:
      'Chaveiro para abertura de portas no ABC: Santo André, São Bernardo, São Caetano, Diadema e Mauá. Porta trancada, chave perdida ou esquecida dentro. Chame no WhatsApp.',
    icon: 'door',
    destaque: true,
    intro: [
      'Chave esquecida dentro de casa, perdida na rua ou porta que bateu com a chave do lado de dentro: é uma das situações mais comuns para um chaveiro. A CR Chaveiro vai até o seu endereço no ABC Paulista para abrir a porta de casas, apartamentos, salas comerciais e portões.',
      'Trabalhamos com ferramentas próprias de abertura para fechaduras de cilindro (Yale), tetra, gorje e multiponto, buscando sempre que possível abrir sem danificar a porta. Se for preciso trocar o miolo depois da abertura, fazemos na mesma visita.',
    ],
    sinais: [
      'Porta bateu com a chave do lado de dentro',
      'Chave perdida ou roubada',
      'Fechadura travada que não gira nem com a chave certa',
      'Chave quebrou dentro do miolo',
      'Imóvel recém-comprado ou alugado sem todas as chaves',
    ],
    comoFazemos: [
      'Você chama no WhatsApp e informa o endereço e o tipo de porta',
      'O chaveiro vai até o local com as ferramentas de abertura',
      'Confirmamos que você é morador ou responsável pelo imóvel',
      'Abrimos a porta e, se você quiser, trocamos o miolo na hora',
    ],
    faq: [
      {
        q: 'Vocês abrem porta sem quebrar a fechadura?',
        a: 'Na maior parte dos casos, sim. Usamos técnicas de abertura que preservam a porta e a fechadura. Em fechaduras muito antigas ou danificadas pode ser necessário trocar o miolo, e você é informado no local.',
      },
      {
        q: 'Precisa comprovar que o imóvel é meu?',
        a: 'Por segurança, pedimos um documento com o endereço ou a confirmação de um responsável pelo imóvel. Isso protege você e a sua casa.',
      },
    ],
  },
  {
    slug: 'copia-de-chaves',
    nome: 'Cópia de Chaves',
    categoria: 'Residencial',
    keyword: 'Cópia de chaves no ABC Paulista',
    resumo: 'Cópias de chaves Yale, tetra, gorje, multiponto e de cadeado, feitas na hora.',
    metaDescription:
      'Cópia de chaves no ABC Paulista: Yale, tetra, gorje, multiponto, cadeado e caixa de correio. Feitas na loja ou no local. Chame a CR Chaveiro no WhatsApp.',
    icon: 'key',
    destaque: true,
    intro: [
      'Fazemos cópias de chaves residenciais e comerciais de todos os tipos comuns: chave Yale (a mais usada em portas de casa), tetra, gorje (chave de cano, das fechaduras antigas), multiponto, chaves de cadeado, de armário, de gaveta e de caixa de correio.',
      'A cópia é feita em máquina de precisão e conferida no final, para a chave girar macio na fechadura. Você pode trazer a chave original na loja ou pedir o atendimento no local.',
    ],
    sinais: [
      'Mudou de casa e precisa de chaves para a família',
      'Vai deixar uma chave com vizinho, diarista ou parente',
      'A chave original está gasta e já está difícil de girar',
      'Precisa de cópia de chave tetra ou multiponto',
      'Chaves de armário, gaveta, cadeado ou caixa de correio',
    ],
    comoFazemos: [
      'Identificamos o tipo e o modelo da chave original',
      'Selecionamos o modelo de chave virgem correto',
      'Copiamos em máquina e acertamos os detalhes no acabamento',
      'Testamos a cópia para garantir que ela gira sem forçar',
    ],
    faq: [
      {
        q: 'Vocês copiam chave tetra?',
        a: 'Sim. Fazemos cópias de chave tetra, Yale, gorje, multiponto e de cadeado.',
      },
      {
        q: 'Dá para copiar uma chave muito gasta?',
        a: 'Na maioria das vezes sim. Se a original estiver muito desgastada, avaliamos se vale fazer a cópia ou trocar o miolo para ter chaves novas.',
      },
    ],
  },
  {
    slug: 'troca-de-miolo',
    nome: 'Troca de Miolo (Segredo)',
    categoria: 'Residencial',
    keyword: 'Troca de miolo e segredo de fechadura',
    resumo: 'Troque o segredo da fechadura sem trocar a fechadura inteira. Ideal após mudança ou chave perdida.',
    metaDescription:
      'Troca de miolo (segredo) de fechadura no ABC Paulista. Mudou de casa, perdeu a chave ou foi roubado? Trocamos o cilindro no local. CR Chaveiro, chame no WhatsApp.',
    icon: 'cylinder',
    destaque: true,
    intro: [
      'O miolo, também chamado de cilindro ou segredo, é a peça da fechadura onde a chave entra. Trocar só o miolo é a forma mais rápida e econômica de impedir que chaves antigas continuem abrindo a sua porta.',
      'Fazemos a troca de miolo de fechaduras de porta de entrada, porta interna, portão e porta de comércio, com novos jogos de chave. Também fazemos a recodificação do segredo quando o modelo permite.',
    ],
    sinais: [
      'Mudou para um imóvel novo (comprado ou alugado)',
      'Perdeu a chave ou teve a bolsa roubada',
      'Ex-funcionário, inquilino ou prestador ainda tem cópia',
      'A chave está agarrando ou o miolo está gasto',
      'Quer padronizar várias portas com a mesma chave',
    ],
    comoFazemos: [
      'Verificamos o modelo e a medida do cilindro da sua fechadura',
      'Retiramos o miolo antigo',
      'Instalamos o miolo novo e testamos o funcionamento',
      'Entregamos as chaves novas',
    ],
    faq: [
      {
        q: 'Qual a diferença entre trocar o miolo e trocar a fechadura?',
        a: 'Trocar o miolo muda o segredo e as chaves, mantendo a fechadura. A troca da fechadura inteira é indicada quando ela está quebrada, desgastada ou quando você quer um modelo mais seguro.',
      },
      {
        q: 'Dá para usar a mesma chave em várias portas?',
        a: 'Sim. Em muitos modelos é possível instalar miolos com o mesmo segredo, para abrir várias portas com uma chave só.',
      },
    ],
  },
  {
    slug: 'instalacao-de-fechaduras',
    nome: 'Instalação e Troca de Fechaduras',
    categoria: 'Residencial',
    keyword: 'Instalação e troca de fechaduras',
    resumo: 'Instalamos e trocamos fechaduras de porta, portão, tetra, multiponto, trincos e trancas.',
    metaDescription:
      'Instalação e troca de fechaduras no ABC: fechadura de porta, tetra, multiponto, tranca, trinco e ferrolho. Chaveiro no local. CR Chaveiro, chame no WhatsApp.',
    icon: 'lock',
    intro: [
      'Fechadura velha, frouxa, enferrujada ou que já não dá segurança? Fazemos a troca completa e a instalação de fechaduras novas em portas de madeira, de ferro, de alumínio e em portões.',
      'Instalamos fechaduras externas e internas, tetra, multiponto, trancas auxiliares, ferrolhos, trincos e travas de segurança, com o acabamento ajustado para a porta fechar bem.',
    ],
    sinais: [
      'A fechadura está solta, enferrujada ou com a lingueta falhando',
      'Quer aumentar a segurança da porta de entrada',
      'Porta nova que precisa de fechadura',
      'Quer instalar uma tranca ou ferrolho adicional',
      'Fechadura que não fecha direito no batente',
    ],
    comoFazemos: [
      'Avaliamos a porta, o batente e o modelo de fechadura ideal',
      'Fazemos os furos e encaixes necessários',
      'Instalamos e alinhamos a fechadura com a contra-testa',
      'Testamos chave, maçaneta e lingueta várias vezes',
    ],
    faq: [
      {
        q: 'Vocês vendem a fechadura?',
        a: 'Fale com a gente no WhatsApp: podemos indicar o modelo ideal para a sua porta e combinar se a fechadura vem da nossa loja ou se você já tem a peça.',
      },
      {
        q: 'Instalam fechadura em porta de ferro e de alumínio?',
        a: 'Sim. Trabalhamos com portas de madeira, ferro e alumínio, além de portões.',
      },
    ],
  },
  {
    slug: 'conserto-de-fechaduras',
    nome: 'Conserto de Fechaduras',
    categoria: 'Residencial',
    keyword: 'Conserto de fechaduras',
    resumo: 'Fechadura emperrada, chave que não gira, maçaneta solta ou lingueta travada? A gente conserta.',
    metaDescription:
      'Conserto de fechaduras no ABC Paulista: fechadura emperrada, chave que não gira, lingueta travada, maçaneta solta. Chaveiro vai até você. Chame no WhatsApp.',
    icon: 'shield',
    intro: [
      'Nem toda fechadura com problema precisa ser trocada. Muitas vezes é sujeira, falta de lubrificação, mola quebrada, lingueta desalinhada ou porta que cedeu no batente.',
      'O chaveiro da CR Chaveiro identifica a causa, faz a manutenção ou o ajuste necessário e só indica a troca quando o conserto não compensa.',
    ],
    sinais: [
      'A chave entra, mas não gira ou gira com muita força',
      'A lingueta não volta ou não entra no batente',
      'A maçaneta está solta ou caída',
      'A porta só tranca empurrando ou levantando',
      'Barulho de peça solta dentro da fechadura',
    ],
    comoFazemos: [
      'Testamos a fechadura e a porta para achar a causa',
      'Desmontamos, limpamos e lubrificamos o mecanismo',
      'Trocamos molas ou peças internas quando necessário',
      'Ajustamos a contra-testa para a porta fechar sem esforço',
    ],
    faq: [
      {
        q: 'Posso passar óleo na fechadura?',
        a: 'Evite óleo de cozinha ou desengripante comum: eles acumulam poeira e pioram o problema. O ideal é grafite em pó ou lubrificante próprio para fechaduras.',
      },
      {
        q: 'Vale a pena consertar ou é melhor trocar?',
        a: 'Depende do estado da fechadura. Depois de avaliar no local, explicamos as duas opções para você decidir.',
      },
    ],
  },
  {
    slug: 'fechadura-digital',
    nome: 'Fechadura Digital',
    categoria: 'Residencial',
    keyword: 'Instalação de fechadura digital',
    resumo: 'Instalação, configuração e manutenção de fechaduras digitais e eletrônicas.',
    metaDescription:
      'Instalação de fechadura digital e eletrônica no ABC Paulista: senha, biometria, cartão e app. Instalação e manutenção. CR Chaveiro, chame no WhatsApp.',
    icon: 'digital',
    intro: [
      'A fechadura digital acaba com a preocupação de esquecer ou perder a chave: a porta abre com senha, digital, cartão, chaveiro de aproximação ou aplicativo, dependendo do modelo.',
      'Fazemos a instalação em portas de madeira e de metal, com o recorte e a fixação corretos, configuramos as senhas e cadastros e explicamos como usar. Também atendemos fechaduras digitais que travaram ou ficaram sem bateria.',
    ],
    sinais: [
      'Quer parar de usar chave na porta de entrada',
      'Imóvel de aluguel por temporada com troca frequente de hóspedes',
      'Escritório ou consultório com várias pessoas entrando',
      'Fechadura digital travada ou sem bateria',
      'Precisa recadastrar senhas e digitais',
    ],
    comoFazemos: [
      'Conferimos se a porta comporta o modelo escolhido',
      'Fazemos o recorte e instalamos a fechadura',
      'Cadastramos senhas, digitais ou cartões',
      'Testamos a abertura por todos os meios e explicamos o uso',
    ],
    faq: [
      {
        q: 'Qualquer porta aceita fechadura digital?',
        a: 'A maioria das portas de madeira e de metal aceita, mas a espessura e o tipo de porta importam. Mande uma foto da porta no WhatsApp para avaliarmos.',
      },
      {
        q: 'E se a bateria acabar?',
        a: 'A maioria dos modelos avisa quando a bateria está fraca e tem chave mecânica de emergência ou entrada para energia externa. Se travar, atendemos no local.',
      },
    ],
  },
  {
    slug: 'chave-quebrada-na-fechadura',
    nome: 'Chave Quebrada na Fechadura',
    categoria: 'Residencial',
    keyword: 'Extração de chave quebrada na fechadura',
    resumo: 'Retiramos o pedaço de chave quebrada do miolo da porta, do cadeado ou do carro.',
    metaDescription:
      'Chave quebrou dentro da fechadura? Chaveiro no ABC Paulista retira o pedaço e faz chave nova. Porta, portão, cadeado e carro. Chame a CR Chaveiro no WhatsApp.',
    icon: 'broken',
    intro: [
      'A chave quebrou e ficou um pedaço preso dentro do miolo? Não tente tirar com grampo, cola ou alicate: isso costuma empurrar o pedaço mais para dentro e danificar os pinos da fechadura.',
      'Usamos extratores próprios para retirar o pedaço de chave de portas, portões, cadeados e carros. Depois da extração, fazemos uma chave nova a partir do pedaço ou trocamos o miolo, se ele tiver sido danificado.',
    ],
    sinais: [
      'Ficou um pedaço da chave dentro do miolo',
      'A chave entortou e quebrou ao girar',
      'Alguém tentou tirar e empurrou o pedaço para dentro',
      'Chave quebrada na ignição ou na porta do carro',
    ],
    comoFazemos: [
      'Avaliamos a posição do pedaço dentro do miolo',
      'Retiramos com extrator, sem forçar os pinos',
      'Testamos o miolo com uma chave',
      'Fazemos chave nova ou trocamos o miolo, se necessário',
    ],
    faq: [
      {
        q: 'Dá para fazer chave nova a partir do pedaço quebrado?',
        a: 'Em muitos casos, sim. Juntando as duas partes da chave conseguimos fazer uma cópia nova.',
      },
      {
        q: 'Preciso trocar a fechadura?',
        a: 'Normalmente não. Na maioria das vezes basta retirar o pedaço. A troca do miolo só é indicada se ele tiver sido danificado.',
      },
    ],
  },
  {
    slug: 'fechadura-de-portao',
    nome: 'Fechadura de Portão e Elétrica',
    categoria: 'Residencial',
    keyword: 'Fechadura elétrica e fechadura de portão',
    resumo: 'Instalação e conserto de fechadura elétrica, fechadura de portão e cadeados.',
    metaDescription:
      'Fechadura elétrica e de portão no ABC Paulista: instalação, conserto e troca. Portão que não abre pelo interfone? Chame a CR Chaveiro no WhatsApp.',
    icon: 'gate',
    intro: [
      'O portão é a primeira barreira da casa e sofre com sol, chuva e uso diário. Fazemos instalação, troca e conserto de fechaduras de portão, fechaduras elétricas (aquelas que abrem pelo interfone ou botoeira) e cadeados.',
      'Também ajustamos portões que estão desalinhados e não deixam a fechadura travar direito.',
    ],
    sinais: [
      'O portão não abre pelo interfone ou botoeira',
      'A fechadura do portão está enferrujada ou travando',
      'Quer instalar fechadura elétrica no portão',
      'Portão que só tranca com força',
      'Cadeado travado ou chave perdida',
    ],
    comoFazemos: [
      'Testamos a fechadura e, se for elétrica, o acionamento',
      'Identificamos se o problema é na fechadura, no portão ou na ligação',
      'Consertamos ou instalamos a fechadura nova',
      'Alinhamos o portão e testamos várias vezes',
    ],
    faq: [
      {
        q: 'Instalam fechadura elétrica em portão de ferro?',
        a: 'Sim. Instalamos fechadura elétrica em portões de ferro, alumínio e madeira.',
      },
      {
        q: 'O portão abre só com a chave, não pelo interfone. O que pode ser?',
        a: 'Pode ser a fechadura elétrica, o botão, a fiação ou o próprio interfone. No local, testamos a fechadura para identificar a causa.',
      },
    ],
  },
  {
    slug: 'abertura-de-cofres',
    nome: 'Abertura de Cofres',
    categoria: 'Residencial',
    keyword: 'Abertura de cofres',
    resumo: 'Abertura de cofres com senha esquecida, chave perdida ou fechadura eletrônica com defeito.',
    metaDescription:
      'Abertura de cofres no ABC Paulista: senha esquecida, chave perdida ou cofre eletrônico travado. Chaveiro especializado. Chame a CR Chaveiro no WhatsApp.',
    icon: 'safe',
    intro: [
      'Esqueceu a senha, perdeu a chave ou o cofre eletrônico parou de responder? Fazemos a abertura de cofres residenciais e comerciais, mecânicos e eletrônicos.',
      'Depois da abertura, podemos trocar a fechadura ou o segredo para o cofre voltar a ser usado com segurança.',
    ],
    sinais: [
      'Esqueceu a senha do cofre',
      'Perdeu a chave do cofre',
      'Cofre eletrônico sem resposta, mesmo com bateria nova',
      'Cofre de imóvel comprado ou herdado sem a combinação',
    ],
    comoFazemos: [
      'Identificamos o modelo e o tipo de fechadura do cofre',
      'Confirmamos que você é o proprietário ou responsável',
      'Fazemos a abertura com a técnica adequada ao modelo',
      'Trocamos segredo ou fechadura, se você quiser',
    ],
    faq: [
      {
        q: 'O cofre fica danificado depois da abertura?',
        a: 'Depende do modelo e do tipo de travamento. Explicamos as opções no local antes de começar.',
      },
      {
        q: 'Atendem cofres de empresa?',
        a: 'Sim. Atendemos cofres residenciais e comerciais.',
      },
    ],
  },

  // ───────────── AUTOMOTIVO ─────────────
  {
    slug: 'abertura-de-carros',
    nome: 'Abertura de Carros',
    categoria: 'Automotivo',
    keyword: 'Abertura de carros no ABC Paulista',
    resumo: 'Chave trancada dentro do carro ou perdida? Abrimos o veículo no local onde ele está.',
    metaDescription:
      'Chaveiro automotivo para abertura de carros no ABC Paulista. Chave trancada dentro do carro ou perdida? Vamos até o veículo. CR Chaveiro, chame no WhatsApp.',
    icon: 'car',
    destaque: true,
    intro: [
      'Trancou a chave dentro do carro, perdeu a chave na rua ou a fechadura da porta travou? O chaveiro automotivo da CR Chaveiro vai até onde o carro está, em qualquer cidade do ABC Paulista.',
      'Usamos ferramentas de abertura automotiva que abrem a porta sem quebrar o vidro e sem forçar a lataria. Se a chave foi perdida, já podemos fazer uma chave nova no local.',
    ],
    sinais: [
      'A chave ficou trancada dentro do carro',
      'Chave perdida ou roubada',
      'A porta não abre com a chave nem com o controle',
      'Bateria do carro descarregou e a trava elétrica não responde',
      'Fechadura da porta ou do porta-malas travada',
    ],
    comoFazemos: [
      'Você informa o endereço, a marca, o modelo e o ano do carro',
      'O chaveiro vai até o veículo',
      'Confirmamos o documento do veículo e do proprietário',
      'Abrimos a porta sem danos e, se precisar, fazemos chave nova',
    ],
    faq: [
      {
        q: 'Vocês quebram o vidro para abrir o carro?',
        a: 'Não. Usamos ferramentas de abertura automotiva que acessam a trava sem quebrar vidro e sem amassar a lataria.',
      },
      {
        q: 'Abrem carros de qualquer marca?',
        a: 'Atendemos as principais marcas nacionais e importadas. Informe marca, modelo e ano no WhatsApp para confirmarmos.',
      },
    ],
  },
  {
    slug: 'copia-de-chave-automotiva',
    nome: 'Cópia de Chave de Carro',
    categoria: 'Automotivo',
    keyword: 'Cópia de chave de carro',
    resumo: 'Cópias de chaves de carro simples, codificadas, canivete e gorje (laser).',
    metaDescription:
      'Cópia de chave de carro no ABC Paulista: chave simples, codificada, canivete e gorje (laser). Chave reserva para o seu carro. CR Chaveiro, chame no WhatsApp.',
    icon: 'keyCar',
    destaque: true,
    intro: [
      'Ter uma chave reserva do carro evita muita dor de cabeça e custa bem menos do que fazer uma chave do zero depois de perder a única que você tem.',
      'Fazemos cópias de chaves automotivas comuns, chaves de corte gorje (também chamadas de laser ou pista), chaves canivete e chaves codificadas com chip, para carros nacionais e importados.',
    ],
    sinais: [
      'Seu carro tem uma chave só',
      'Comprou um carro usado que veio sem a chave reserva',
      'A chave está gasta e falhando na ignição',
      'Precisa de chave para outro motorista da família',
    ],
    comoFazemos: [
      'Identificamos o tipo de chave e se ela tem chip',
      'Fazemos o corte da chave nova em máquina',
      'Codificamos o chip, quando o carro tem imobilizador',
      'Testamos portas, ignição e partida do motor',
    ],
    faq: [
      {
        q: 'Como saber se minha chave tem chip?',
        a: 'A maioria dos carros fabricados a partir dos anos 2000 tem chave com chip (imobilizador). Mande marca, modelo e ano no WhatsApp que confirmamos para você.',
      },
      {
        q: 'Precisa levar o carro?',
        a: 'Para chaves com chip, sim: o carro precisa estar presente para a codificação. Atendemos no local onde o carro está ou na nossa loja.',
      },
    ],
  },
  {
    slug: 'chave-codificada',
    nome: 'Chave Codificada (Chip)',
    categoria: 'Automotivo',
    keyword: 'Chave codificada com chip para carro',
    resumo: 'Fazemos e codificamos chave com chip (transponder) para o imobilizador do carro.',
    metaDescription:
      'Chave codificada com chip para carros no ABC Paulista. Codificação de transponder e imobilizador, chave reserva e perda total. CR Chaveiro, chame no WhatsApp.',
    icon: 'chip',
    destaque: true,
    intro: [
      'Nos carros com imobilizador, a chave tem um chip (transponder) que conversa com o módulo do veículo. Sem o chip codificado, a chave até gira na ignição, mas o motor não pega.',
      'A CR Chaveiro faz a codificação de chaves com chip para as principais marcas, tanto para fazer uma chave reserva quanto em casos de perda de todas as chaves do carro.',
    ],
    sinais: [
      'A chave gira, mas o carro não pega (luz do imobilizador piscando)',
      'Perdeu todas as chaves do carro',
      'Quer uma chave reserva com chip',
      'Trocou o miolo de ignição e precisa de chave nova',
      'Chip da chave danificado após queda ou água',
    ],
    comoFazemos: [
      'Identificamos o sistema de imobilizador do veículo',
      'Cortamos a chave nova',
      'Codificamos o chip com equipamento de diagnóstico',
      'Testamos partida, portas e funções da chave',
    ],
    faq: [
      {
        q: 'Perdi todas as chaves. Dá para fazer uma nova?',
        a: 'Na maioria dos modelos, sim. Fazemos a chave e a codificação no local onde o carro está. Será necessário apresentar o documento do veículo.',
      },
      {
        q: 'Preciso ir à concessionária?',
        a: 'Não necessariamente. Fazemos a codificação de chaves com chip para as principais marcas, sem precisar guinchar o carro até a concessionária.',
      },
    ],
  },
  {
    slug: 'chave-canivete-e-controle',
    nome: 'Chave Canivete e Controle',
    categoria: 'Automotivo',
    keyword: 'Chave canivete e controle de carro',
    resumo: 'Chave canivete, telecomando, troca de carcaça e conserto de controle de alarme.',
    metaDescription:
      'Chave canivete e controle (telecomando) de carro no ABC Paulista: chave nova, troca de carcaça, conserto de botões e programação. CR Chaveiro no WhatsApp.',
    icon: 'remote',
    intro: [
      'A chave canivete junta chave e controle em uma peça só. Com o uso, a carcaça quebra, a lâmina fica solta, os botões param de funcionar ou o controle perde a programação.',
      'Fazemos chave canivete nova, troca de carcaça (mantendo o chip e a placa originais), conserto de botões e programação de telecomandos de trava e alarme.',
    ],
    sinais: [
      'Carcaça da chave quebrada ou rachada',
      'A lâmina canivete não abre ou não trava',
      'Os botões do controle não respondem',
      'O controle perdeu a programação',
      'Quer transformar a chave comum em canivete',
    ],
    comoFazemos: [
      'Avaliamos a chave, a placa e o chip',
      'Trocamos a carcaça ou montamos a chave canivete nova',
      'Programamos o controle e o chip no veículo, se necessário',
      'Testamos travas, alarme e partida',
    ],
    faq: [
      {
        q: 'Trocar só a carcaça resolve?',
        a: 'Quando a placa e o chip estão bons, sim. Transferimos as peças internas para uma carcaça nova e a chave volta a funcionar normalmente.',
      },
      {
        q: 'Vocês programam controle de alarme?',
        a: 'Sim. Programamos telecomandos de trava e alarme de diversos modelos. Informe marca, modelo e ano no WhatsApp.',
      },
    ],
  },
  {
    slug: 'conserto-de-ignicao',
    nome: 'Conserto de Ignição',
    categoria: 'Automotivo',
    keyword: 'Conserto e troca de ignição de carro',
    resumo: 'Ignição travada, chave que não gira ou miolo gasto? Consertamos ou trocamos o contato.',
    metaDescription:
      'Conserto e troca de ignição (contato) de carro no ABC Paulista. Chave não gira, volante travado, miolo gasto. Chaveiro automotivo. Chame no WhatsApp.',
    icon: 'bolt',
    intro: [
      'Chave que não gira na ignição, volante travado, contato falhando ou miolo desgastado depois de anos de uso: são problemas comuns que deixam o carro parado.',
      'O chaveiro automotivo faz o reparo ou a troca do miolo de ignição e das fechaduras das portas e do porta-malas, deixando tudo funcionando com a mesma chave.',
    ],
    sinais: [
      'A chave não gira na ignição',
      'Volante travado mesmo com a chave certa',
      'Precisa mexer a chave para o carro pegar',
      'Ignição danificada após tentativa de furto',
      'Miolo das portas e ignição com chaves diferentes',
    ],
    comoFazemos: [
      'Verificamos se o problema é na chave, no miolo ou na trava do volante',
      'Desmontamos e reparamos o miolo de ignição',
      'Trocamos o miolo, quando não há conserto',
      'Ajustamos para portas e ignição usarem a mesma chave',
    ],
    faq: [
      {
        q: 'O volante travou e a chave não gira. O que faço?',
        a: 'Tente girar a chave enquanto movimenta o volante de leve para os dois lados, sem forçar. Se não destravar, chame um chaveiro: forçar pode quebrar a chave dentro da ignição.',
      },
      {
        q: 'Atendem no local onde o carro está?',
        a: 'Sim. Vamos até o carro em qualquer cidade do ABC Paulista.',
      },
    ],
  },
  {
    slug: 'chave-de-moto',
    nome: 'Chave de Moto',
    categoria: 'Automotivo',
    keyword: 'Cópia e chave de moto',
    resumo: 'Cópia de chave de moto, chave nova em caso de perda e chave com chip.',
    metaDescription:
      'Chave de moto no ABC Paulista: cópia, chave nova em caso de perda, chave com chip e conserto de ignição de moto. CR Chaveiro, chame no WhatsApp.',
    icon: 'moto',
    intro: [
      'Fazemos cópias de chaves de moto e chaves novas quando a original foi perdida, para as principais marcas. Nas motos com imobilizador, também codificamos o chip.',
      'Atendemos ainda miolo de ignição, trava de baú e fechadura do tanque de moto.',
    ],
    sinais: [
      'A moto tem uma chave só',
      'Perdeu a chave da moto',
      'A chave da moto está gasta e falhando',
      'Ignição ou trava de guidão emperrada',
      'Chave de baú ou de tanque perdida',
    ],
    comoFazemos: [
      'Identificamos o modelo da chave e se ela tem chip',
      'Fazemos o corte da chave nova',
      'Codificamos o chip, quando necessário',
      'Testamos ignição, guidão, tanque e baú',
    ],
    faq: [
      {
        q: 'Perdi a única chave da moto. Tem solução?',
        a: 'Sim. Fazemos uma chave nova a partir da ignição ou de outra fechadura da moto. Será necessário apresentar o documento do veículo.',
      },
      {
        q: 'Fazem chave de baú?',
        a: 'Sim. Fazemos cópia e chave nova para baús, travas e tanque.',
      },
    ],
  },

  // ───────────── COMERCIAL ─────────────
  {
    slug: 'chaveiro-para-empresas',
    nome: 'Chaveiro para Empresas e Condomínios',
    categoria: 'Comercial',
    keyword: 'Chaveiro para empresas e condomínios',
    resumo: 'Fechaduras de comércio, porta de enrolar, chave mestra e manutenção para condomínios.',
    metaDescription:
      'Chaveiro para empresas, lojas e condomínios no ABC Paulista: porta de enrolar, chave mestra, troca de segredo e manutenção. CR Chaveiro no WhatsApp.',
    icon: 'building',
    intro: [
      'Lojas, escritórios, galpões e condomínios têm muitas portas, muitas chaves e muita gente circulando. Ter um chaveiro de confiança faz diferença na segurança e na rotina.',
      'Atendemos abertura e troca de fechaduras de porta de enrolar (porta de aço), fechaduras de vidro temperado, sistema de chave mestra, cópias em quantidade, troca de segredo após saída de funcionários e manutenção de fechaduras de áreas comuns.',
    ],
    sinais: [
      'Saída de funcionário que tinha chave',
      'Porta de enrolar com cadeado ou fechadura travada',
      'Precisa de várias cópias para a equipe',
      'Quer uma chave mestra que abre todas as salas',
      'Manutenção de fechaduras de condomínio',
    ],
    comoFazemos: [
      'Levantamos as portas e as necessidades do local',
      'Propomos a solução: troca de segredo, chave mestra ou fechaduras novas',
      'Executamos o serviço com o mínimo de impacto no funcionamento',
      'Entregamos as chaves identificadas',
    ],
    faq: [
      {
        q: 'O que é sistema de chave mestra?',
        a: 'É um conjunto de fechaduras em que cada porta tem a sua chave, mas uma chave mestra abre todas. Muito usado em escritórios, condomínios e hotéis.',
      },
      {
        q: 'Atendem porta de enrolar?',
        a: 'Sim. Fazemos abertura, troca de fechadura e de cadeados de portas de enrolar.',
      },
    ],
  },
];

export const servicosDestaque = servicos.filter((s) => s.destaque);

export function servicosPorCategoria() {
  return categorias
    .map((categoria) => ({ categoria, servicos: servicos.filter((s) => s.categoria === categoria) }))
    .filter((g) => g.servicos.length > 0);
}

export function getServico(slug: string) {
  return servicos.find((s) => s.slug === slug);
}
