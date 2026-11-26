export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  initials: string;
  role: string;
}

export interface PostComment {
  id: string;
  author: UserProfile;
  text: string;
  createdAt: string;
}

export interface Post {
  id: string;
  author: UserProfile;
  content: string;
  createdAt: string;
  ratings: number[];
  userRating?: number;
  comments: PostComment[];
}

export const CURRENT_USER: UserProfile = {
  id: 'arthur',
  name: 'Arthur Medeiros Pinheiro',
  handle: '@arthurpinheiro',
  initials: 'AP',
  role: 'Estudante de Infoweb • DIATINF / IFRN',
};

export const COMMUNITY_USERS: Record<string, UserProfile> = {
  arthur: CURRENT_USER,
  maria: {
    id: 'maria',
    name: 'Maria Silva',
    handle: '@mariasilva',
    initials: 'MS',
    role: 'Design & Frontend • Infoweb',
  },
  pedro: {
    id: 'pedro',
    name: 'Pedro Lima',
    handle: '@pedrolima',
    initials: 'PL',
    role: 'Backend & APIs • Infoweb',
  },
  carlos: {
    id: 'carlos',
    name: 'Carlos Costa',
    handle: '@carloscosta',
    initials: 'CC',
    role: 'DevOps & Cloud • DIATINF',
  },
  ana: {
    id: 'ana',
    name: 'Ana Costa',
    handle: '@anacosta',
    initials: 'AC',
    role: 'Mobile & UX • Infoweb',
  },
  luis: {
    id: 'luis',
    name: 'Luís Pereira',
    handle: '@luispereira',
    initials: 'LP',
    role: 'Fullstack • DIATINF',
  },
  fernanda: {
    id: 'fernanda',
    name: 'Fernanda Dias',
    handle: '@fernandadias',
    initials: 'FD',
    role: 'Banco de Dados • Infoweb',
  },
};

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    author: COMMUNITY_USERS.maria,
    content: 'Acordando com uma ideia incrível para um novo projeto de design. #criatividade',
    createdAt: '2m',
    ratings: [2, 3],
    comments: [
      {
        id: 'c-1',
        author: COMMUNITY_USERS.pedro,
        text: 'Sensacional, Maria! Quero ver.',
        createdAt: '1m',
      },
      {
        id: 'c-2',
        author: CURRENT_USER,
        text: 'Ficou muito bom! Essa paleta da DIATINF combina demais.',
        createdAt: '1m',
      },
      {
        id: 'c-3',
        author: CURRENT_USER,
        text: 'Vamos aplicar esse padrão nas telas do projeto de POS.',
        createdAt: 'agora',
      },
      {
        id: 'c-4',
        author: CURRENT_USER,
        text: 'Se precisar de ajuda com os componentes em React Native, me avisa!',
        createdAt: 'agora',
      },
    ],
  },
  {
    id: 'post-2',
    author: CURRENT_USER,
    content:
      'Desenvolvendo a aplicação Diatinf X em React Native + Expo na disciplina de Programação Orientada a Serviços! Totalmente responsiva para celular e computador. #reactnative #diatinf #infoweb',
    createdAt: '10m',
    ratings: [5, 4, 5],
    userRating: 5,
    comments: [
      {
        id: 'c-5',
        author: COMMUNITY_USERS.pedro,
        text: 'Layout super limpo e responsivo, Arthur!',
        createdAt: '7m',
      },
      {
        id: 'c-6',
        author: COMMUNITY_USERS.maria,
        text: 'Adorei o contraste com #00383f e #ffffff!',
        createdAt: '5m',
      },
      {
        id: 'c-7',
        author: COMMUNITY_USERS.carlos,
        text: 'Testado no navegador e no celular, rodando liso.',
        createdAt: '3m',
      },
    ],
  },
  {
    id: 'post-3',
    author: COMMUNITY_USERS.carlos,
    content: 'Alguém mais com problemas no deploy hoje? #infoweb #deploy',
    createdAt: '15m',
    ratings: [3, 4],
    comments: [
      {
        id: 'c-8',
        author: COMMUNITY_USERS.pedro,
        text: 'Aqui deu certo depois que ajustei as variáveis de ambiente.',
        createdAt: '12m',
      },
    ],
  },
  {
    id: 'post-4',
    author: COMMUNITY_USERS.pedro,
    content:
      'Finalizando os endpoints da API REST para conectar com o frontend mobile em /web. #pos #backend',
    createdAt: '32m',
    ratings: [4, 5],
    comments: [
      {
        id: 'c-9',
        author: CURRENT_USER,
        text: 'Boa, Pedro! Já deixei a estrutura de dados preparada.',
        createdAt: '25m',
      },
    ],
  },
  {
    id: 'post-5',
    author: COMMUNITY_USERS.ana,
    content:
      'Revisando os padrões de identidade visual da DIATINF para o nosso aplicativo da turma. #diatinf #criatividade',
    createdAt: '1h',
    ratings: [4, 4],
    comments: [
      {
        id: 'c-10',
        author: CURRENT_USER,
        text: 'O manual da DIATINF ajuda muito na escolha da tipografia e cores.',
        createdAt: '48m',
      },
    ],
  },
];

export const TRENDING_HASHTAGS = [
  '#criatividade',
  '#infoweb',
  '#reactnative',
  '#diatinf',
  '#pos',
];
