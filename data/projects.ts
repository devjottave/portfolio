import type { Locale } from "@/i18n/routing";

export type Localized = Record<Locale, string>;

export type Project = {
  id: string;
  title: Localized;
  description: Localized;
  image: string;
  technologies: string[];
  demoUrl: string | null;
  githubUrl: string | null;
  featured?: boolean;
  features?: Record<Locale, string[]>;
  status?: Localized;
  details?: Localized;
  before?: Localized;
  after?: Localized;
  note?: Localized;
};

export const projects: Project[] = [
  {
    id: "monitor-de-viagens",
    title: { pt: "Monitor de viagens", en: "Trip monitor", es: "Monitor de viajes" },
    description: { pt: "Avisa sozinho quando um guincho vai longe e pode voltar com carga.", en: "Alerts on its own when a tow truck goes far and could return with a load.", es: "Avisa solo cuando una grúa va lejos y puede volver con carga." },
    image: "/projects/monitor.webp",
    technologies: ["JavaScript", "HTML", "CSS", "PostgreSQL", "Supabase"],
    demoUrl: "/projetos/monitor-de-viagens",
    githubUrl: null,
    featured: true,
    features: {
      pt: ["Acompanha os atendimentos da empresa pelo navegador", "Identifica as viagens acima de 100 km", "Envia o alerta automático pelo Telegram", "Reúne tudo em um painel web próprio"],
      en: ["Follows the company's service calls through the browser", "Identifies trips over 100 km", "Sends the automatic alert through Telegram", "Brings everything together in its own web panel"],
      es: ["Sigue los servicios de la empresa desde el navegador", "Identifica los viajes de más de 100 km", "Envía la alerta automática por Telegram", "Reúne todo en un panel web propio"],
    },
    status: { pt: "Em uso todos os dias", en: "In use every day", es: "En uso todos los días" },
    details: { pt: "Feito para uma empresa de guincho. Uma extensão de navegador acompanha os atendimentos, calcula a distância e avisa quando um caminhão vai longe e pode voltar com carga.", en: "Built for a towing company. A browser extension follows the jobs, calculates the distance and alerts when a truck goes far and could return with a load.", es: "Hecho para una empresa de grúas. Una extensión de navegador sigue los servicios, calcula la distancia y avisa cuando un camión va lejos y puede volver con carga." },
    before: { pt: "15 minutos conferindo as viagens uma a uma.", en: "15 minutes checking trips one by one.", es: "15 minutos revisando los viajes uno por uno." },
    after: { pt: "5 minutos, com o alerta chegando sozinho.", en: "5 minutes, with alerts arriving on their own.", es: "5 minutos, con la alerta llegando sola." },
    note: { pt: "Motoristas e viagens inventados. Distância em linha reta mais 30%; o sistema real calcula por estrada.", en: "Made-up drivers and trips. Straight-line distance plus 30%; the real system uses road distance.", es: "Conductores y viajes inventados. Distancia en línea recta más 30%; el sistema real calcula por carretera." },
  },
  {
    id: "gestao-para-restaurante",
    title: { pt: "Gestão para restaurante", en: "Restaurant management", es: "Gestión para restaurante" },
    description: { pt: "Do pedido na mesa à conta fechada, sem papel.", en: "From the order at the table to the paid bill, without paper.", es: "Del pedido en la mesa a la cuenta cerrada, sin papel." },
    image: "/projects/restaurante.webp",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
    demoUrl: "/projetos/gestao-para-restaurante",
    githubUrl: null,
    featured: true,
    features: {
      pt: ["Pedido do cliente por QR Code na mesa e aplicativo web para os garçons", "Telas da cozinha e do bar com os pedidos de cada setor", "Caixa, pagamento, clientes, produtos, cardápio e estoque", "Importação dos dados do sistema antigo", "Planejado: versões para instalar, com impressão e uso sem internet"],
      en: ["Customer orders by QR code at the table and a web app for waiters", "Kitchen and bar screens with each area's orders", "Cashier, payment, customers, products, menu and stock", "Data import from the previous system", "Planned: installable versions, with printing and offline use"],
      es: ["Pedido del cliente por código QR en la mesa y aplicación web para los camareros", "Pantallas de cocina y bar con los pedidos de cada sector", "Caja, pago, clientes, productos, menú e inventario", "Importación de los datos del sistema anterior", "Planeado: versiones instalables, con impresión y uso sin internet"],
    },
    status: { pt: "Em desenvolvimento", en: "In development", es: "En desarrollo" },
    details: { pt: "Criado com um pesqueiro da região, em visitas ao local. Reúne pedido por QR Code, cozinha, bar, caixa, estoque e clientes. A versão para instalar vai funcionar sem internet.", en: "Created with a local fishing-park restaurant, through visits to the place. It brings together QR code orders, kitchen, bar, cashier, stock and customers. The installable version will work offline.", es: "Creado con un restaurante de pesca de la región, en visitas al lugar. Reúne pedido por código QR, cocina, bar, caja, inventario y clientes. La versión instalable funcionará sin internet." },
    before: { pt: "O cliente espera o garçom para conseguir pedir.", en: "Guests wait for a waiter before they can order.", es: "El cliente espera al camarero para poder pedir." },
    after: { pt: "Ele pede pelo celular e cada item cai na cozinha ou no bar.", en: "They order by phone and each item goes to the kitchen or the bar.", es: "Pide por el móvil y cada ítem llega a la cocina o al bar." },
    note: { pt: "Cardápio, mesa e preços inventados.", en: "Made-up menu, table and prices.", es: "Menú, mesa y precios inventados." },
  },
  {
    id: "tanktoons",
    title: { pt: "Tanktoons", en: "Tanktoons", es: "Tanktoons" },
    description: { pt: "Batalha de tanques em estilo cartoon, feita na Unity.", en: "Cartoon-style tank battles, made in Unity.", es: "Batalla de tanques en estilo cartoon, hecha en Unity." },
    image: "/projects/tanktoons.webp",
    technologies: ["Unity", "C#", "Three.js"],
    demoUrl: "/projetos/tanktoons",
    githubUrl: null,
    featured: true,
    features: {
      pt: ["Direção, pulo, boost e mira para todos os lados", "Partidas 1 contra 1 com adversário controlado pelo computador", "Tanques com cinco vidas, placar e cronômetro", "Mapa em formato de ilha, com relevo, água e cachoeiras", "Planejado: modo online e novos mapas"],
      en: ["Driving, jumping, boost and aiming in every direction", "1 versus 1 matches against a computer-controlled opponent", "Tanks with five lives, scoreboard and timer", "Island-shaped map with terrain, water and waterfalls", "Planned: online mode and new maps"],
      es: ["Conducción, salto, impulso y puntería en todas las direcciones", "Partidas 1 contra 1 con un rival controlado por la computadora", "Tanques con cinco vidas, marcador y cronómetro", "Mapa con forma de isla, con relieve, agua y cascadas", "Planeado: modo en línea y nuevos mapas"],
    },
    status: { pt: "Em construção", en: "Work in progress", es: "En construcción" },
    details: { pt: "Um jogo 3D de batalha numa ilha. O adversário é controlado pelo computador, e o modo online entre jogadores vem depois. Aqui você testa o tanque inicial do jogo.", en: "A 3D battle game on an island. The opponent is controlled by the computer, and online play between players comes later. Here you can try the game's starter tank.", es: "Un juego 3D de batalla en una isla. El rival lo controla la computadora, y el modo en línea entre jugadores vendrá después. Aquí pruebas el tanque inicial del juego." },
    before: { pt: "Uma ideia: tanques de guerra com jeito de desenho animado.", en: "An idea: war tanks with a cartoon look.", es: "Una idea: tanques de guerra con aire de dibujo animado." },
    after: { pt: "Já dá para dirigir, pular, mirar e enfrentar um adversário.", en: "You can already drive, jump, aim and face an opponent.", es: "Ya se puede conducir, saltar, apuntar y enfrentar a un rival." },
    note: { pt: "Arena feita para o site com o tanque original do jogo.", en: "Arena made for this site with the game's original tank.", es: "Arena hecha para el sitio con el tanque original del juego." },
  },
  {
    id: "studio-de-conteudo",
    title: { pt: "Studio de conteúdo", en: "Content studio", es: "Studio de contenido" },
    description: { pt: "O painel por trás da dev.jotta, meu perfil sobre programação.", en: "The panel behind dev.jotta, my programming profile.", es: "El panel detrás de dev.jotta, mi perfil sobre programación." },
    image: "/projects/studio.webp",
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase"],
    demoUrl: "/projetos/studio-de-conteudo",
    githubUrl: null,
    featured: false,
    features: {
      pt: ["Guarda as ideias em uma fila", "Monta as imagens no visual do perfil", "Deixa cada publicação para eu revisar e aprovar", "Agenda e publica no horário marcado", "Mostra os números de alcance"],
      en: ["Keeps ideas in a queue", "Builds the images in the profile's style", "Leaves each post for me to review and approve", "Schedules and publishes at the set time", "Shows reach numbers"],
      es: ["Guarda las ideas en una lista", "Arma las imágenes con el estilo del perfil", "Deja cada publicación para que yo la revise y apruebe", "Programa y publica a la hora marcada", "Muestra los números de alcance"],
    },
    status: { pt: "Projeto pessoal", en: "Personal project", es: "Proyecto personal" },
    details: { pt: "O painel que cuida do meu perfil sobre programação no Instagram: fila de ideias, montagem das imagens, aprovação, agendamento e números de alcance.", en: "The panel that runs my programming profile on Instagram: idea queue, image layout, approval, scheduling and reach numbers.", es: "El panel que cuida mi perfil sobre programación en Instagram: lista de ideas, montaje de imágenes, aprobación, programación y números de alcance." },
    before: { pt: "Escrever, montar e lembrar de publicar todos os dias.", en: "Writing, designing and remembering to post every day.", es: "Escribir, diseñar y acordarse de publicar todos los días." },
    after: { pt: "Eu reviso e o post sai no horário marcado.", en: "I review it and the post goes out on schedule.", es: "Yo reviso y la publicación sale a la hora marcada." },
    note: { pt: "Publicações de exemplo.", en: "Sample posts.", es: "Publicaciones de ejemplo." },
  },
];
