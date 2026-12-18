export const contact = {
  email: 'mw64097@gmail.com',
  whatsapp: 'https://wa.me/5561999963686',
  linkedin: 'https://www.linkedin.com/in/markos-winycius-cavalcante-santos-7786933b8/',
  github: 'https://github.com/markoswcs',
  instagram: 'https://www.instagram.com/markoswcs/',
};

// Galeria: cada item vira /img/g/<nome>-<largura>.webp (gerado por npm run images).
// phone = tela de celular (480/900); o resto sai em 1000/1800.
const shot = (name, caption, phone = false) => ({ name, caption, phone });

export const projects = [
  {
    id: 'bot',
    name: 'Bot Conversa Próprio',
    kind: 'Automação de WhatsApp · CRM',
    year: '2026',
    summary: 'Plataforma própria de atendimento no WhatsApp, sem mensalidade: funis automáticos com texto, áudio e mídia, caixa de entrada ao vivo, CRM em Kanban, follow-ups, métricas de funil e integração com vendas.',
    highlights: ['Fluxos visuais etapa por etapa', 'Caixa de entrada em tempo real', 'Anti-ban: ritmo humanizado'],
    stack: ['Node.js', 'Baileys', 'Server-Sent Events', 'PM2', 'Linux'],
    private: true,
    domain: 'painel.botconversa',
    tone: '#00a884',
    gallery: [
      shot('bot-inbox', 'Caixa de entrada: o bot conduz a conversa e mostra em que etapa do funil o cliente está.'),
      shot('bot-crm', 'CRM em Kanban: cada contato na sua etapa, com etiquetas e sequências de follow-up.'),
      shot('bot-flows', 'Editor de fluxos: as mensagens que o bot envia, em ordem, com perguntas e condições.'),
      shot('bot-metrics', 'Métricas: funil de vendas, taxa de resposta e volume de mensagens.'),
    ],
    note: 'Prints com dados fictícios de demonstração.',
  },
  {
    id: 'flowy',
    name: 'Flowy',
    kind: 'Produtividade · Web app',
    year: '2026',
    summary: 'Tarefas que se organizam sozinhas, agenda do Google, treinos com progresso, notas, mapas mentais e lembretes push — no celular e no computador.',
    highlights: ['Entende tarefas escritas ou faladas', 'Google Agenda e Tarefas', 'Lembretes com o app fechado'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Supabase'],
    url: 'https://github.com/markoswcs/Flowy',
    live: 'https://useflowy.vercel.app',
    domain: 'useflowy.vercel.app',
    tone: '#7b5cff',
    gallery: [
      shot('flowy-hero', 'Início: tarefas do dia, busca que entende linguagem natural e treinos no celular.'),
      shot('flowy-como-funciona', 'Escreva ou fale a tarefa: o Flowy organiza data, hora e pasta sozinho.'),
      shot('flowy-recursos', 'Mapas mentais, notas, calendário com feriados e lembretes no celular ou no PC.'),
      shot('flowy-treinos', 'Treinos: plano montado para você, séries completas, recordes e progresso.'),
      shot('flowy-agenda', 'Agenda: até 3 contas Google, feriados e grade de aulas no mesmo calendário.'),
    ],
  },
  {
    id: 'sfl',
    name: 'SFL Pro',
    kind: 'PWA · Notificações em tempo real',
    year: '2026',
    summary: 'App para jogadores de Sunflower Land: timers de tudo o que está crescendo na fazenda, mercado P2P em reais, lucro do dia e push no segundo em que algo fica pronto — mesmo com o app fechado.',
    highlights: ['Push com o app fechado', 'Mercado e lucro em R$', 'Português e inglês, offline'],
    stack: ['React', 'Vite', 'PWA', 'Supabase Edge Functions', 'Vercel'],
    url: 'https://github.com/markoswcs/SFL-Pro',
    live: 'https://sfl-pro.vercel.app',
    device: 'phone',
    tone: '#3ccf6e',
    gallery: [
      shot('sfl-fazenda', 'Fazenda: saldo em reais, itens prontos e o próximo a ficar pronto.', true),
      shot('sfl-timers', 'VIP, expansão da ilha, Floating Island e 175 timers da fazenda.', true),
      shot('sfl-mercado', 'Mercado P2P: maiores altas e quedas, favoritos e sinal de “bom vender”.', true),
      shot('sfl-lucro', 'Lucro: avisos de hora de vender e de comprar pela meta escolhida.', true),
      shot('sfl-alertas', 'Alertas: liga e desliga cada categoria e cada item.', true),
    ],
  },
  {
    id: 'rotina',
    name: 'Rotina de Aprovação',
    kind: 'App de estudos · Produto digital',
    year: '2026',
    summary: 'App de estudos para o ENEM e concursos, instalável e offline: plano diário, questões reais com gabarito, simulados cronometrados, guia de redação, lei seca e calendário de provas. Vendido pela Kiwify.',
    highlights: ['Questões oficiais com correção', 'Funciona offline', 'Produto à venda'],
    stack: ['React', 'TypeScript', 'Tailwind', 'PWA', 'Vercel'],
    private: true,
    device: 'phone',
    tone: '#ff6a1a',
    gallery: [
      shot('rotina-hoje', 'Hoje: contagem para a prova, ritmo de estudo e cronômetro de foco.', true),
      shot('rotina-materias', 'Matérias do ENEM com guia completo de redação.', true),
      shot('rotina-questoes', 'Banco de questões reais do ENEM, de 2009 a 2026.', true),
      shot('rotina-quiz', 'Treino cronometrado com texto-base e alternativas.', true),
      shot('rotina-leiseca', 'Lei seca: Constituição Federal com busca por artigo.', true),
      shot('rotina-datas', 'Datas e prazos do ENEM e dos concursos.', true),
    ],
  },
  {
    id: 'cota',
    name: 'Cota Zero',
    kind: 'Jogo no Roblox · FPS cartoon',
    year: '2026',
    summary: 'Jogo de tiro em estilo cartoon no Roblox: mapa próprio, armas espalhadas pela partida, modos de jogo, loja com skins, caixas com raridade e recompensas diárias. Modelagem 3D e código feitos por mim.',
    highlights: ['Publicado no Roblox', 'Skins e caixas com raridade', 'Mapa e modelos 3D próprios'],
    stack: ['Luau', 'Roblox Studio', 'Python', 'Modelagem 3D'],
    private: true,
    live: 'https://www.roblox.com/games/84605826625817/Cota-Zero',
    liveLabel: 'Jogar no Roblox',
    domain: 'roblox.com/games/cota-zero',
    tone: '#f5b82e',
    gallery: [
      shot('cota-capa', 'Cota Zero: tiro, pulo e caos na Ilha da Maré.'),
      shot('cota-abertura', 'Abertura de caixa com a skin sorteada.'),
      shot('cota-caixas', 'Loja: Caixa Mascote e Caixa Arsenal, com chance de cada raridade.'),
      shot('cota-armas', 'Skins de armas, de comum a lendária.'),
      shot('cota-personagens', 'Skins de personagens.'),
      shot('cota-trajes', 'Trajes modelados em 3D para o jogo.'),
      shot('cota-xerex', 'Xerex: skin exclusiva com 4 variações.'),
    ],
  },
  {
    id: 'danilo',
    name: 'Dr. Danilo Marega',
    kind: 'Site · Odontologia',
    year: '2026',
    summary: 'Site do Centro Odontológico Danilo Marega: clínicas na Asa Norte e no Gama, tratamentos, artigos e agendamento direto pelo WhatsApp, com versão mobile caprichada.',
    stack: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    url: 'https://github.com/markoswcs/Site_DaniloMarega',
    live: 'https://danilomarega-bay.vercel.app',
    image: 'danilo',
    widths: [800, 1440],
    tone: '#1fa45a',
  },
  {
    id: 'dopashop',
    name: 'DopaShop',
    kind: 'E-commerce gamificado',
    year: '2026',
    summary: 'Loja com moeda virtual, abertura de caixas, roletas, crash game e batalhas ao vivo entre amigos — e-commerce que vira jogo.',
    stack: ['React', 'Vite', 'Tailwind', 'Three.js', 'Node.js', 'Socket.IO'],
    url: 'https://github.com/markoswcs/Dopamina',
    image: 'dopashop',
    widths: [800, 1440],
    tone: '#ff5a2c',
  },
  {
    id: 'notion',
    name: 'Notion Templates',
    kind: 'Landing page · Produto digital',
    year: '2026',
    summary: 'Landing page de venda para 10 templates de organização, com Analytics, Tag Manager e checkout integrado à Kiwify.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Analytics'],
    url: 'https://github.com/markoswcs/notion-templates',
    image: 'notion',
    widths: [700, 1300],
    tone: '#5a7bb5',
  },
  {
    id: 'gabriella',
    name: 'Markos & Gabriella',
    kind: 'Experiência interativa',
    year: '2025',
    summary: 'Um livro digital de memórias: galeria, animações, contador dinâmico e trilha sonora — feito com carinho e código.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://github.com/markoswcs',
    image: 'gabriella',
    widths: [700, 1200],
    tone: '#c2416b',
  },
];

// Os 5 primeiros ficam em destaque (cards grandes com galeria); o resto vai para "Outros trabalhos".
export const featured = projects.filter(p => p.gallery);
export const others = projects.filter(p => !p.gallery);

export const skills = [
  { title: 'Desenvolvimento', text: 'Interfaces rápidas, acessíveis e responsivas.', tags: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Java', 'Python'] },
  { title: 'Back-end & automação', text: 'APIs, bots e servidores que rodam sozinhos, 24 horas.', tags: ['Node.js', 'Supabase', 'PostgreSQL', 'WhatsApp (Baileys)', 'PM2', 'Linux'] },
  { title: 'Apps & jogos', text: 'Do navegador para o bolso — e para dentro do Roblox.', tags: ['PWA', 'Push', 'Vercel', 'Luau', 'Roblox Studio'] },
  { title: 'Design', text: 'Nível intermediário, com foco em usabilidade.', tags: ['Figma', 'Photoshop', 'UX'] },
  { title: 'Audiovisual', text: 'Gravação, criação e edição de vídeos para marcas.', tags: ['Roteiro', 'Gravação', 'Edição'] },
];

export const education = [
  { period: '2023 — 2026', title: 'Bacharelado em Engenharia de Software', place: 'UNICEPLAC — formado em dezembro de 2026', done: true },
  { period: 'Curso', title: 'Design gráfico no Figma', place: 'FigFlow' },
  { period: 'Cursos', title: 'LGPD, Segurança da Informação e Auditoria de Sistemas', place: 'UNIEDUCAR' },
  { period: 'Cursos', title: 'Administração, Empreendedorismo e Inovação', place: 'Fundação Bradesco' },
];

export const languages = [
  ['Português', 'Nativo', 1],
  ['Espanhol', 'Básico', 0.4],
  ['Inglês', 'Iniciante', 0.25],
];

export const marquee = ['Desenvolvimento web', 'Automação de WhatsApp', 'Apps & PWAs', 'Jogos no Roblox', 'IA generativa', 'UX & design'];
