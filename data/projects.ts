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
  story?: Record<Locale, { title: string; text: string }[]>;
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
    story: {
      pt: [
        { title: "O problema", text: "As viagens apareciam em uma lista que mudava o tempo todo. Para achar as longas, era preciso abrir uma por uma e medir a distância." },
        { title: "A decisão", text: "O sistema da empresa não oferecia uma integração para eu usar. Em vez de esperar por isso, criei uma extensão que lê a tela já aberta no computador do turno, a cada minuto, e calcula a distância pela estrada." },
        { title: "O que aprendi", text: "Automação que para em silêncio é pior que não ter. Por isso ele também avisa quando perde o acesso, e o painel mostra se está tudo funcionando." },
      ],
      en: [
        { title: "The problem", text: "Trips showed up in a list that changed all the time. To find the long ones, someone had to open them one by one and measure the distance." },
        { title: "The decision", text: "The company's system had no integration I could use. Instead of waiting for one, I built an extension that reads the screen already open on the shift computer, every minute, and calculates the road distance." },
        { title: "What I learned", text: "Automation that stops silently is worse than none. That's why it also warns when it loses access, and the panel shows whether everything is working." },
      ],
      es: [
        { title: "El problema", text: "Los viajes aparecían en una lista que cambiaba todo el tiempo. Para encontrar los largos, había que abrirlos uno por uno y medir la distancia." },
        { title: "La decisión", text: "El sistema de la empresa no ofrecía una integración que yo pudiera usar. En vez de esperarla, creé una extensión que lee la pantalla ya abierta en la computadora del turno, cada minuto, y calcula la distancia por carretera." },
        { title: "Lo que aprendí", text: "Una automatización que se detiene en silencio es peor que no tenerla. Por eso también avisa cuando pierde el acceso, y el panel muestra si todo funciona." },
      ],
    },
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
    story: {
      pt: [
        { title: "O problema", text: "O lugar tem restaurante, bar e lago, e o pedido precisa chegar certo em cada setor. O sistema atual não cobria tudo o que a equipe fazia no dia a dia." },
        { title: "A decisão", text: "Comecei pela versão web, para testar rápido no celular de quem usa. O programa do caixa vem depois, pensado para computadores simples e para continuar funcionando se a internet cair." },
        { title: "O que aprendi", text: "Visitar o local vale mais que imaginar telas. Foi vendo a rotina que defini que cada item vai sozinho para a cozinha ou para o bar, sem depender de alguém repassar." },
      ],
      en: [
        { title: "The problem", text: "The place has a restaurant, a bar and a lake, and each order must reach the right area. The current system didn't cover everything the team did day to day." },
        { title: "The decision", text: "I started with the web version, to test quickly on the phones of the people using it. The cashier program comes next, designed for simple computers and to keep working if the internet goes down." },
        { title: "What I learned", text: "Visiting the place is worth more than imagining screens. Watching the routine led me to send each item straight to the kitchen or the bar, without depending on someone to pass it on." },
      ],
      es: [
        { title: "El problema", text: "El lugar tiene restaurante, bar y lago, y cada pedido debe llegar bien a su sector. El sistema actual no cubría todo lo que el equipo hacía en el día a día." },
        { title: "La decisión", text: "Empecé por la versión web, para probar rápido en el móvil de quien la usa. El programa de caja viene después, pensado para computadoras sencillas y para seguir funcionando si se cae internet." },
        { title: "Lo que aprendí", text: "Visitar el lugar vale más que imaginar pantallas. Viendo la rutina definí que cada ítem va solo a la cocina o al bar, sin depender de que alguien lo pase." },
      ],
    },
  },
  {
    id: "prismax",
    title: { pt: "PrismaX", en: "PrismaX", es: "PrismaX" },
    description: { pt: "Muda o visual do Windows 10 para Windows 11, Mac ou Linux.", en: "Changes the look of Windows 10 to Windows 11, Mac or Linux.", es: "Cambia el aspecto de Windows 10 a Windows 11, Mac o Linux." },
    image: "/projects/prismax.webp",
    technologies: ["C#", ".NET", "WPF"],
    demoUrl: "/projetos/prismax",
    githubUrl: "https://github.com/devjottave/PrismaX-versoes",
    featured: true,
    features: {
      pt: ["Barra de tarefas, dock, menu Iniciar e relógio personalizados", "Estilos completos de Windows, Mac e Linux, com volta ao original em um clique", "Widgets que funcionam na área de trabalho: vídeo do navegador, calculadora, notas, monitor do PC e atalhos", "Central de notificações própria, com calendário e troca da saída de som", "Perfis prontos, galeria de temas on-line, modo foco e previsão do tempo", "Instalador próprio, atualização automática e três idiomas"],
      en: ["Custom taskbar, dock, Start menu and clock", "Complete Windows, Mac and Linux styles, with one-click return to the original", "Widgets that work right on the desktop: browser video, calculator, notes, PC monitor and shortcuts", "Its own notification center, with a calendar and sound output switching", "Ready-made profiles, online theme gallery, focus mode and weather forecast", "Own installer, automatic updates and three languages"],
      es: ["Barra de tareas, dock, menú de inicio y reloj personalizados", "Estilos completos de Windows, Mac y Linux, con regreso al original en un clic", "Widgets que funcionan en el escritorio: video del navegador, calculadora, notas, monitor de la PC y accesos", "Centro de notificaciones propio, con calendario y cambio de la salida de sonido", "Perfiles listos, galería de temas en línea, modo enfoque y pronóstico del tiempo", "Instalador propio, actualización automática y tres idiomas"],
    },
    status: { pt: "Publicado, versão 1.5.5", en: "Released, version 1.5.5", es: "Publicado, versión 1.5.5" },
    details: { pt: "Um programa para Windows 10 que transforma a barra de tarefas, o menu Iniciar, os ícones, o cursor e até o sistema inteiro. Tudo com poucos cliques e com opção de voltar ao original.", en: "A Windows 10 program that transforms the taskbar, Start menu, icons, cursor and even the whole system. All in a few clicks, with the option to go back to the original.", es: "Un programa para Windows 10 que transforma la barra de tareas, el menú de inicio, los íconos, el cursor y hasta el sistema entero. Todo en pocos clics y con opción de volver al original." },
    before: { pt: "Personalizar o Windows pedia vários programas separados.", en: "Customizing Windows required several separate programs.", es: "Personalizar Windows pedía varios programas separados." },
    after: { pt: "Barra, menu, ícones, temas e widgets ficam em um programa só.", en: "Bar, menu, icons, themes and widgets live in a single program.", es: "Barra, menú, íconos, temas y widgets quedan en un solo programa." },
    note: { pt: "Simulação feita para o site. O programa de verdade roda no Windows 10, e o instalador está nas versões do repositório.", en: "Simulation made for this site. The real program runs on Windows 10, and the installer is in the repository's releases.", es: "Simulación hecha para el sitio. El programa real funciona en Windows 10, y el instalador está en las versiones del repositorio." },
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
    featured: true,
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
  {
    id: "app-para-bar",
    title: { pt: "App para bar", en: "Bar app", es: "App para bar" },
    description: { pt: "Comandas, estoque e a arte do cardápio do dia, no celular.", en: "Tabs, stock and the daily menu artwork, on the phone.", es: "Comandas, inventario y el diseño del menú del día, en el móvil." },
    image: "/projects/bar.webp",
    technologies: ["Kotlin", "Android", "Firebase"],
    demoUrl: "/projetos/app-para-bar",
    githubUrl: null,
    featured: true,
    features: {
      pt: ["Comandas de consumo e entrega, com pagamento e reabertura", "Estoque por categoria e cadastro de clientes", "Arte do cardápio do dia pronta para salvar e compartilhar", "Acessos diferentes para dono, funcionário e suporte", "Três temas de cores"],
      en: ["Tabs for eating in and delivery, with payment and reopening", "Stock by category and customer records", "Daily menu artwork ready to save and share", "Different access for owner, staff and support", "Three color themes"],
      es: ["Comandas de consumo y entrega, con pago y reapertura", "Inventario por categoría y registro de clientes", "Diseño del menú del día listo para guardar y compartir", "Accesos diferentes para dueño, empleado y soporte", "Tres temas de colores"],
    },
    status: { pt: "Em evolução, versão web planejada", en: "Being improved, web version planned", es: "En evolución, versión web planeada" },
    details: { pt: "Aplicativo Android nativo para um bar e lanchonete. O dono acompanha o resumo do dia, controla comandas e estoque e gera a imagem do cardápio sem precisar de outro programa.", en: "Native Android app for a bar and snack bar. The owner follows the day's summary, controls tabs and stock, and creates the menu image without another program.", es: "Aplicación Android nativa para un bar y cafetería. El dueño sigue el resumen del día, controla comandas e inventario y genera la imagen del menú sin otro programa." },
    before: { pt: "Montar a imagem do cardápio todos os dias.", en: "Putting together the menu image every day.", es: "Armar la imagen del menú todos los días." },
    after: { pt: "Digita os pratos e a arte sai pronta para compartilhar.", en: "Type the dishes and the artwork comes out ready to share.", es: "Escribe los platos y el diseño sale listo para compartir." },
    note: { pt: "Demonstração só da arte do cardápio, com pratos inventados.", en: "Demo of the menu artwork only, with made-up dishes.", es: "Demostración solo del diseño del menú, con platos inventados." },
  },
  {
    id: "calculadora-de-frete",
    title: { pt: "Calculadora de frete", en: "Freight calculator", es: "Calculadora de flete" },
    description: { pt: "Traça a rota e calcula o valor do frete com pedágio.", en: "Maps the route and calculates the freight price with tolls.", es: "Traza la ruta y calcula el valor del flete con peaje." },
    image: "/projects/frete.webp",
    technologies: ["JavaScript", "HTML", "CSS"],
    demoUrl: "/projetos/calculadora-de-frete",
    githubUrl: null,
    featured: false,
    features: {
      pt: ["Rota pelas estradas entre saída, coleta e entrega", "Volta ao ponto de partida opcional", "Busca as praças de pedágio do caminho", "Categoria do veículo e valores ajustáveis"],
      en: ["Road route between departure, pickup and delivery", "Optional return to the starting point", "Finds the toll plazas along the way", "Vehicle category and adjustable values"],
      es: ["Ruta por carretera entre salida, recogida y entrega", "Regreso opcional al punto de partida", "Busca los peajes del camino", "Categoría del vehículo y valores ajustables"],
    },
    status: { pt: "Em evolução", en: "Being improved", es: "En evolución" },
    details: { pt: "Site para um motorista de frete da região calcular o preço antes de fechar o serviço. Usa mapas abertos para traçar a rota e soma quilometragem e pedágio.", en: "Website for a local freight driver to work out the price before closing a job. It uses open maps to trace the route and adds mileage and tolls.", es: "Sitio para que un transportista de la región calcule el precio antes de cerrar el servicio. Usa mapas abiertos para trazar la ruta y suma kilometraje y peajes." },
    before: { pt: "Conferir a rota no mapa e fazer a conta na mão.", en: "Checking the route on a map and doing the math by hand.", es: "Revisar la ruta en el mapa y hacer la cuenta a mano." },
    after: { pt: "Informa as cidades e recebe o valor final.", en: "Enter the cities and get the final price.", es: "Indica las ciudades y recibe el valor final." },
    note: { pt: "Nesta versão a distância é em linha reta mais 30%, e o pedágio é digitado.", en: "In this version the distance is a straight line plus 30%, and tolls are typed in.", es: "En esta versión la distancia es en línea recta más 30%, y el peaje se escribe." },
  },
  {
    id: "marcador-de-truco",
    title: { pt: "Marcador de truco", en: "Truco scorekeeper", es: "Marcador de truco" },
    description: { pt: "Placar para partidas de truco, com histórico.", en: "Scoreboard for truco card games, with history.", es: "Marcador para partidas de truco, con historial." },
    image: "/projects/truco.webp",
    technologies: ["Kotlin", "Android"],
    demoUrl: "/projetos/marcador-de-truco",
    githubUrl: null,
    featured: false,
    features: {
      pt: ["Criação de partidas com o nome dos times", "Placar de 0 a 12, com botão de truco", "Histórico salvo no próprio celular", "Exclusão de partidas"],
      en: ["Create matches with team names", "Score from 0 to 12, with a truco button", "History saved on the phone itself", "Delete matches"],
      es: ["Creación de partidas con el nombre de los equipos", "Marcador de 0 a 12, con botón de truco", "Historial guardado en el propio móvil", "Eliminación de partidas"],
    },
    status: { pt: "Em evolução", en: "Being improved", es: "En evolución" },
    details: { pt: "Aplicativo Android para marcar os pontos do truco sem papel. Guarda cada partida no celular e mostra o histórico.", en: "Android app to keep truco scores without paper. It saves each match on the phone and shows the history.", es: "Aplicación Android para anotar los puntos del truco sin papel. Guarda cada partida en el móvil y muestra el historial." },
    before: { pt: "Pontos anotados em papel, ou no feijão.", en: "Points kept on paper, or with beans.", es: "Puntos anotados en papel, o con frijoles." },
    after: { pt: "O placar fica na tela e a partida fica salva.", en: "The score stays on screen and the match is saved.", es: "El marcador queda en la pantalla y la partida queda guardada." },
    note: { pt: "Partidas de exemplo.", en: "Sample matches.", es: "Partidas de ejemplo." },
  },
];
