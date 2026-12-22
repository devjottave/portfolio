export type Idioma = "pt" | "en" | "es";

const pt = {
  menu: { projetos: "Projetos", sobre: "Sobre mim", contato: "Contato", pular: "Pular para os projetos", idioma: "Idioma", claro: "Mudar para o modo claro", escuro: "Mudar para o modo escuro" },
  abertura: {
    titulo: "Oi, eu sou o João Victor.",
    texto: "Desenvolvo sistemas, automações e jogos. Comecei resolvendo problemas do meu próprio trabalho.",
    ver: "Ver projetos", falar: "Falar comigo", mouse: "O tanque segue o seu mouse. Clique para atirar.", toque: "Toque nas letras para atirar.",
  },
  rotulos: { antes: "Antes", testar: "Testar agora", jogar: "Jogar agora", fechar: "Fechar", proximo: "Próximo", demo: "Testar", codigo: "Ver código", trecho: "Trecho resumido desta demonstração.", modo: "Modo de exibição" },
  projetos: {
    monitor: {
      titulo: "Monitor de viagens", estado: "Em uso todos os dias", chamada: "Avisa sozinho quando um guincho vai longe e pode voltar com carga.",
      antes: "15 minutos conferindo as viagens uma a uma.", rotulo: "Agora", agora: "5 minutos, com o alerta chegando sozinho.",
      detalhe: "Feito para uma empresa de guincho. Uma extensão de navegador acompanha os atendimentos, calcula a distância e avisa quando um caminhão vai longe e pode voltar com carga.",
      tecnologias: "JavaScript, HTML, CSS, SQL e Supabase", nota: "Motoristas e viagens inventados. Distância em linha reta mais 30%; o sistema real calcula por estrada.",
    },
    gestao: {
      titulo: "Gestão para restaurante", estado: "Em desenvolvimento", chamada: "Do pedido na mesa à conta fechada, sem papel.",
      antes: "O cliente espera o garçom para conseguir pedir.", rotulo: "Com o sistema", agora: "Ele pede pelo celular e cada item cai na cozinha ou no bar.",
      detalhe: "Criado com um pesqueiro da região, em visitas ao local. Reúne pedido por QR Code, cozinha, bar, caixa, estoque e clientes. A versão para instalar vai funcionar sem internet.",
      tecnologias: "TypeScript, React, Next.js, SQL e Supabase", nota: "Cardápio, mesa e preços inventados.",
    },
    studio: {
      titulo: "Studio de conteúdo", estado: "Projeto pessoal", chamada: "O painel por trás da dev.jotta, meu perfil sobre programação.",
      antes: "Escrever, montar e lembrar de publicar todos os dias.", rotulo: "Agora", agora: "Eu reviso e o post sai no horário marcado.",
      detalhe: "O painel que cuida do meu perfil sobre programação no Instagram: fila de ideias, montagem das imagens, aprovação, agendamento e números de alcance.",
      tecnologias: "TypeScript, React, Next.js, SQL e Supabase", nota: "Publicações de exemplo.",
    },
    jogo: {
      titulo: "Tanktoons", estado: "Em construção", chamada: "Batalha de tanques em estilo cartoon, feita na Unity.",
      antes: "Uma ideia: tanques de guerra com jeito de desenho animado.", rotulo: "Agora", agora: "Já dá para dirigir, pular, mirar e enfrentar um adversário.",
      detalhe: "Um jogo 3D de batalha numa ilha. O adversário é controlado pelo computador, e o modo online entre jogadores vem depois. Aqui você testa o tanque inicial do jogo.",
      tecnologias: "C# e Unity 6 no jogo, Three.js nesta demonstração", nota: "Arena feita para o site com o tanque original do jogo.",
    },
  },
  sobre: {
    titulo: "Entendo a rotina antes de programar",
    texto: "Sou de Mafra, Santa Catarina, e curso Análise e Desenvolvimento de Sistemas na PUCPR, com formatura prevista para o primeiro semestre de 2027.",
    caminho: "Por onde passei", uso: "Com o que trabalho",
    passos: [
      ["Desde 2026", "Operação", "Rotas e atendimentos numa empresa de guincho, onde o monitor de viagens nasceu."],
      ["2024 a 2026", "Estoque", "Recebimento, separação e expedição de mercadorias."],
      ["2023 a 2024", "Supermercado", "Caixa e reposição, com atendimento ao público."],
      ["2021 a 2023", "Indústria e serviço público", "Aprendiz de inspeção de qualidade e estágio administrativo."],
    ],
    grupos: [
      ["Desenvolvimento", "TypeScript, JavaScript, React, Next.js, HTML, CSS, C# e Three.js"],
      ["Dados e automação", "SQL, Supabase, extensões de navegador e alertas automáticos"],
      ["Jogos", "Unity 6"],
      ["Design", "Photoshop, Illustrator e After Effects"],
    ],
  },
  contato: { titulo: "Vamos conversar?", texto: "Procuro uma vaga em TI e também aceito projetos de sites e sistemas.", email: "Enviar e-mail" },
  comum: { reiniciar: "Reiniciar", ate: "até", frota: "frota" },
  monitor: {
    origem: "Origem", destino: "Destino", frotaBase: "Frota e base", avisar: "Avisar a partir de", calculando: "Calculando…", registrar: "Registrar viagem", alertas: "Alertas",
    vazio: "O alerta chega aqui quando a viagem passa do limite.", divulgar: "Divulgar retorno", ignorar: "Ignorar", ignorada: "Ignorada", naBase: "Já terminou na base", livre: "Retorno livre para",
    recados: { ajuda: "Escolha a rota e registre a viagem.", igual: "Escolha um destino diferente da origem.", calculo: "Calculando a distância…", abaixo: "Abaixo do limite. Nenhum alerta enviado.", passou: "Passou do limite. Alerta enviado." },
    hoje: "Viagens de hoje", longa: "Viagem longa",
  },
  gestao: {
    mesa: "Mesa 12", pergunta: "O que vai ser hoje?", tirar: "Tirar", adicionar: "Adicionar", enviar: "Enviar pedido com", item: "item", itens: "itens", escolha: "Escolha um item",
    Cozinha: "Cozinha", Bar: "Bar", entregue: "Tudo entregue.", aguardando: "Aguardando pedidos.", pronto: "Pronto", conta: "Conta da mesa 12", contaVazia: "A conta da mesa se monta sozinha a cada pedido.",
    taxa: "Taxa de serviço de 10%", dividir: "Dividir por", pessoa: "pessoa", pessoas: "pessoas", cada: "para cada um", paga: "Conta paga", espera: "Aguardando entrega", fechar: "Fechar a conta", caixa: "Caixa", botao: "Enviar pedido",
    cardapio: [["Porção de tilápia", "porções de tilápia"], ["Batata frita", "batatas fritas"], ["Suco de laranja", "sucos de laranja"], ["Água com gás", "águas com gás"]],
  },
  studio: {
    revisar: "Revisar a publicação", aprovado: "Aprovado", aprovar: "Aprovar para", outro: "Ver outro", semana: "Semana, sempre às 18h", livre: "Livre", pagina: "Página",
    dias: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"], antigo: "Dicas de React",
    posts: [
      { curto: "Dicas de Git", paginas: ["Comandos Git que salvam seu dia", "git stash guarda o que você ainda não terminou", "git reset --soft HEAD~1 desfaz o último commit sem perder nada"], legenda: "Aquele commit errado, a troca de branch no meio do trabalho. Separei o que resolve as situações mais chatas." },
      { curto: "Dicas de CSS", paginas: ["Seu CSS não precisa de tanta media query", "clamp() ajusta o tamanho entre um mínimo e um máximo", "auto-fit deixa a grade decidir quantas colunas cabem"], legenda: "Duas funções que deixam o layout se adaptar sozinho, com menos código para manter." },
    ],
    capas: ["Comandos Git que salvam seu dia", "Seu CSS não precisa de tanta media query", "React: quando usar useMemo", "SQL: entenda o JOIN de vez", "Erros comuns com async e await", "Como organizar seu primeiro projeto"],
  },
  jogo: {
    arena: "Arena do Tanktoons. Use W, A, S e D para dirigir e clique para atirar.", foto: "Tanque verde com estrela do Tanktoons", erro: "Seu navegador não conseguiu abrir a cena 3D.", carregando: "Carregando o tanque…",
    fim: "Arena limpa. Bom de mira!", caixotes: "Caixotes", de: "de", mouse: "W, A, S, D para dirigir, mouse para mirar, clique para atirar", toque: "Toque para mirar e atirar",
  },
};

export type Textos = typeof pt;

const en: Textos = {
  menu: { projetos: "Projects", sobre: "About me", contato: "Contact", pular: "Skip to projects", idioma: "Language", claro: "Switch to light mode", escuro: "Switch to dark mode" },
  abertura: {
    titulo: "Hi, I'm João Victor.",
    texto: "I build systems, automations and games. I started by solving problems in my own job.",
    ver: "See projects", falar: "Get in touch", mouse: "The tank follows your mouse. Click to shoot.", toque: "Tap the letters to shoot.",
  },
  rotulos: { antes: "Before", testar: "Try it now", jogar: "Play now", fechar: "Close", proximo: "Next", demo: "Try", codigo: "See code", trecho: "Shortened excerpt from this demo.", modo: "View mode" },
  projetos: {
    monitor: {
      titulo: "Trip monitor", estado: "In use every day", chamada: "Alerts on its own when a tow truck goes far and could return with a load.",
      antes: "15 minutes checking trips one by one.", rotulo: "Now", agora: "5 minutes, with alerts arriving on their own.",
      detalhe: "Built for a towing company. A browser extension follows the jobs, calculates the distance and alerts when a truck goes far and could return with a load.",
      tecnologias: "JavaScript, HTML, CSS, SQL and Supabase", nota: "Made-up drivers and trips. Straight-line distance plus 30%; the real system uses road distance.",
    },
    gestao: {
      titulo: "Restaurant management", estado: "In development", chamada: "From the order at the table to the paid bill, without paper.",
      antes: "Guests wait for a waiter before they can order.", rotulo: "With the system", agora: "They order by phone and each item goes to the kitchen or the bar.",
      detalhe: "Created with a local fishing-park restaurant, through visits to the place. It brings together QR code orders, kitchen, bar, cashier, stock and customers. The installable version will work offline.",
      tecnologias: "TypeScript, React, Next.js, SQL and Supabase", nota: "Made-up menu, table and prices.",
    },
    studio: {
      titulo: "Content studio", estado: "Personal project", chamada: "The panel behind dev.jotta, my programming profile.",
      antes: "Writing, designing and remembering to post every day.", rotulo: "Now", agora: "I review it and the post goes out on schedule.",
      detalhe: "The panel that runs my programming profile on Instagram: idea queue, image layout, approval, scheduling and reach numbers.",
      tecnologias: "TypeScript, React, Next.js, SQL and Supabase", nota: "Sample posts.",
    },
    jogo: {
      titulo: "Tanktoons", estado: "Work in progress", chamada: "Cartoon-style tank battles, made in Unity.",
      antes: "An idea: war tanks with a cartoon look.", rotulo: "Now", agora: "You can already drive, jump, aim and face an opponent.",
      detalhe: "A 3D battle game on an island. The opponent is controlled by the computer, and online play between players comes later. Here you can try the game's starter tank.",
      tecnologias: "C# and Unity 6 in the game, Three.js in this demo", nota: "Arena made for this site with the game's original tank.",
    },
  },
  sobre: {
    titulo: "I learn the routine before I code",
    texto: "I'm from Mafra, in southern Brazil, and I study Systems Analysis and Development at PUCPR, expecting to graduate in the first half of 2027.",
    caminho: "Where I've worked", uso: "What I work with",
    passos: [
      ["Since 2026", "Operations", "Routes and service calls at a towing company, where the trip monitor was born."],
      ["2024 to 2026", "Warehouse", "Receiving, picking and shipping goods."],
      ["2023 to 2024", "Supermarket", "Cashier and restocking, serving customers."],
      ["2021 to 2023", "Industry and public service", "Quality inspection apprentice and administrative intern."],
    ],
    grupos: [
      ["Development", "TypeScript, JavaScript, React, Next.js, HTML, CSS, C# and Three.js"],
      ["Data and automation", "SQL, Supabase, browser extensions and automatic alerts"],
      ["Games", "Unity 6"],
      ["Design", "Photoshop, Illustrator and After Effects"],
    ],
  },
  contato: { titulo: "Shall we talk?", texto: "I'm looking for a job in tech and I also take on website and system projects.", email: "Send e-mail" },
  comum: { reiniciar: "Restart", ate: "to", frota: "truck" },
  monitor: {
    origem: "From", destino: "To", frotaBase: "Truck and base", avisar: "Alert from", calculando: "Calculating…", registrar: "Log trip", alertas: "Alerts",
    vazio: "The alert shows up here when a trip goes over the limit.", divulgar: "Offer return trip", ignorar: "Ignore", ignorada: "Ignored", naBase: "Already ended at base", livre: "Free return to",
    recados: { ajuda: "Pick a route and log the trip.", igual: "Pick a destination different from the origin.", calculo: "Calculating the distance…", abaixo: "Below the limit. No alert sent.", passou: "Over the limit. Alert sent." },
    hoje: "Today's trips", longa: "Long trip",
  },
  gestao: {
    mesa: "Table 12", pergunta: "What will it be today?", tirar: "Remove", adicionar: "Add", enviar: "Send order with", item: "item", itens: "items", escolha: "Pick an item",
    Cozinha: "Kitchen", Bar: "Bar", entregue: "All delivered.", aguardando: "Waiting for orders.", pronto: "Ready", conta: "Table 12 bill", contaVazia: "The bill builds itself with each order.",
    taxa: "10% service charge", dividir: "Split between", pessoa: "person", pessoas: "people", cada: "each", paga: "Bill paid", espera: "Waiting for delivery", fechar: "Close the bill", caixa: "Cashier", botao: "Send order",
    cardapio: [["Fried tilapia", "fried tilapias"], ["French fries", "french fries"], ["Orange juice", "orange juices"], ["Sparkling water", "sparkling waters"]],
  },
  studio: {
    revisar: "Review the post", aprovado: "Approved", aprovar: "Approve for", outro: "See another", semana: "Week, always at 6 pm", livre: "Free", pagina: "Page",
    dias: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], antigo: "React tips",
    posts: [
      { curto: "Git tips", paginas: ["Git commands that save your day", "git stash keeps what you haven't finished yet", "git reset --soft HEAD~1 undoes the last commit without losing anything"], legenda: "That wrong commit, the branch switch halfway through. I picked what solves the most annoying cases." },
      { curto: "CSS tips", paginas: ["Your CSS doesn't need so many media queries", "clamp() keeps a size between a minimum and a maximum", "auto-fit lets the grid decide how many columns fit"], legenda: "Two functions that let the layout adapt by itself, with less code to maintain." },
    ],
    capas: ["Git commands that save your day", "Your CSS doesn't need so many media queries", "React: when to use useMemo", "SQL: finally understand JOIN", "Common async and await mistakes", "How to organize your first project"],
  },
  jogo: {
    arena: "Tanktoons arena. Use W, A, S and D to drive and click to shoot.", foto: "Green Tanktoons tank with a star", erro: "Your browser could not open the 3D scene.", carregando: "Loading the tank…",
    fim: "Arena cleared. Nice aim!", caixotes: "Crates", de: "of", mouse: "W, A, S, D to drive, mouse to aim, click to shoot", toque: "Tap to aim and shoot",
  },
};

const es: Textos = {
  menu: { projetos: "Proyectos", sobre: "Sobre mí", contato: "Contacto", pular: "Ir a los proyectos", idioma: "Idioma", claro: "Cambiar al modo claro", escuro: "Cambiar al modo oscuro" },
  abertura: {
    titulo: "Hola, soy João Victor.",
    texto: "Desarrollo sistemas, automatizaciones y juegos. Empecé resolviendo problemas de mi propio trabajo.",
    ver: "Ver proyectos", falar: "Hablar conmigo", mouse: "El tanque sigue tu ratón. Haz clic para disparar.", toque: "Toca las letras para disparar.",
  },
  rotulos: { antes: "Antes", testar: "Probar ahora", jogar: "Jugar ahora", fechar: "Cerrar", proximo: "Siguiente", demo: "Probar", codigo: "Ver código", trecho: "Fragmento resumido de esta demostración.", modo: "Modo de vista" },
  projetos: {
    monitor: {
      titulo: "Monitor de viajes", estado: "En uso todos los días", chamada: "Avisa solo cuando una grúa va lejos y puede volver con carga.",
      antes: "15 minutos revisando los viajes uno por uno.", rotulo: "Ahora", agora: "5 minutos, con la alerta llegando sola.",
      detalhe: "Hecho para una empresa de grúas. Una extensión de navegador sigue los servicios, calcula la distancia y avisa cuando un camión va lejos y puede volver con carga.",
      tecnologias: "JavaScript, HTML, CSS, SQL y Supabase", nota: "Conductores y viajes inventados. Distancia en línea recta más 30%; el sistema real calcula por carretera.",
    },
    gestao: {
      titulo: "Gestión para restaurante", estado: "En desarrollo", chamada: "Del pedido en la mesa a la cuenta cerrada, sin papel.",
      antes: "El cliente espera al camarero para poder pedir.", rotulo: "Con el sistema", agora: "Pide por el móvil y cada ítem llega a la cocina o al bar.",
      detalhe: "Creado con un restaurante de pesca de la región, en visitas al lugar. Reúne pedido por código QR, cocina, bar, caja, inventario y clientes. La versión instalable funcionará sin internet.",
      tecnologias: "TypeScript, React, Next.js, SQL y Supabase", nota: "Menú, mesa y precios inventados.",
    },
    studio: {
      titulo: "Studio de contenido", estado: "Proyecto personal", chamada: "El panel detrás de dev.jotta, mi perfil sobre programación.",
      antes: "Escribir, diseñar y acordarse de publicar todos los días.", rotulo: "Ahora", agora: "Yo reviso y la publicación sale a la hora marcada.",
      detalhe: "El panel que cuida mi perfil sobre programación en Instagram: lista de ideas, montaje de imágenes, aprobación, programación y números de alcance.",
      tecnologias: "TypeScript, React, Next.js, SQL y Supabase", nota: "Publicaciones de ejemplo.",
    },
    jogo: {
      titulo: "Tanktoons", estado: "En construcción", chamada: "Batalla de tanques en estilo cartoon, hecha en Unity.",
      antes: "Una idea: tanques de guerra con aire de dibujo animado.", rotulo: "Ahora", agora: "Ya se puede conducir, saltar, apuntar y enfrentar a un rival.",
      detalhe: "Un juego 3D de batalla en una isla. El rival lo controla la computadora, y el modo en línea entre jugadores vendrá después. Aquí pruebas el tanque inicial del juego.",
      tecnologias: "C# y Unity 6 en el juego, Three.js en esta demostración", nota: "Arena hecha para el sitio con el tanque original del juego.",
    },
  },
  sobre: {
    titulo: "Entiendo la rutina antes de programar",
    texto: "Soy de Mafra, en el sur de Brasil, y estudio Análisis y Desarrollo de Sistemas en la PUCPR, con graduación prevista para el primer semestre de 2027.",
    caminho: "Por dónde pasé", uso: "Con qué trabajo",
    passos: [
      ["Desde 2026", "Operación", "Rutas y servicios en una empresa de grúas, donde nació el monitor de viajes."],
      ["2024 a 2026", "Almacén", "Recepción, preparación y envío de mercancías."],
      ["2023 a 2024", "Supermercado", "Caja y reposición, con atención al público."],
      ["2021 a 2023", "Industria y servicio público", "Aprendiz de inspección de calidad y prácticas administrativas."],
    ],
    grupos: [
      ["Desarrollo", "TypeScript, JavaScript, React, Next.js, HTML, CSS, C# y Three.js"],
      ["Datos y automatización", "SQL, Supabase, extensiones de navegador y alertas automáticas"],
      ["Juegos", "Unity 6"],
      ["Diseño", "Photoshop, Illustrator y After Effects"],
    ],
  },
  contato: { titulo: "¿Hablamos?", texto: "Busco trabajo en TI y también acepto proyectos de sitios y sistemas.", email: "Enviar correo" },
  comum: { reiniciar: "Reiniciar", ate: "a", frota: "grúa" },
  monitor: {
    origem: "Origen", destino: "Destino", frotaBase: "Grúa y base", avisar: "Avisar desde", calculando: "Calculando…", registrar: "Registrar viaje", alertas: "Alertas",
    vazio: "La alerta llega aquí cuando el viaje pasa del límite.", divulgar: "Ofrecer regreso", ignorar: "Ignorar", ignorada: "Ignorada", naBase: "Ya terminó en la base", livre: "Regreso libre a",
    recados: { ajuda: "Elige la ruta y registra el viaje.", igual: "Elige un destino diferente del origen.", calculo: "Calculando la distancia…", abaixo: "Por debajo del límite. Ninguna alerta enviada.", passou: "Pasó del límite. Alerta enviada." },
    hoje: "Viajes de hoy", longa: "Viaje largo",
  },
  gestao: {
    mesa: "Mesa 12", pergunta: "¿Qué va a ser hoy?", tirar: "Quitar", adicionar: "Agregar", enviar: "Enviar pedido con", item: "ítem", itens: "ítems", escolha: "Elige un ítem",
    Cozinha: "Cocina", Bar: "Bar", entregue: "Todo entregado.", aguardando: "Esperando pedidos.", pronto: "Listo", conta: "Cuenta de la mesa 12", contaVazia: "La cuenta se arma sola con cada pedido.",
    taxa: "Servicio del 10%", dividir: "Dividir entre", pessoa: "persona", pessoas: "personas", cada: "para cada uno", paga: "Cuenta pagada", espera: "Esperando entrega", fechar: "Cerrar la cuenta", caixa: "Caja", botao: "Enviar pedido",
    cardapio: [["Tilapia frita", "tilapias fritas"], ["Papas fritas", "papas fritas"], ["Jugo de naranja", "jugos de naranja"], ["Agua con gas", "aguas con gas"]],
  },
  studio: {
    revisar: "Revisar la publicación", aprovado: "Aprobado", aprovar: "Aprobar para", outro: "Ver otra", semana: "Semana, siempre a las 18h", livre: "Libre", pagina: "Página",
    dias: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"], antigo: "Consejos de React",
    posts: [
      { curto: "Consejos de Git", paginas: ["Comandos de Git que salvan tu día", "git stash guarda lo que aún no terminaste", "git reset --soft HEAD~1 deshace el último commit sin perder nada"], legenda: "Ese commit equivocado, el cambio de branch a mitad del trabajo. Reuní lo que resuelve los casos más molestos." },
      { curto: "Consejos de CSS", paginas: ["Tu CSS no necesita tantas media queries", "clamp() ajusta el tamaño entre un mínimo y un máximo", "auto-fit deja que la cuadrícula decida cuántas columnas caben"], legenda: "Dos funciones que dejan que el diseño se adapte solo, con menos código que mantener." },
    ],
    capas: ["Comandos de Git que salvan tu día", "Tu CSS no necesita tantas media queries", "React: cuándo usar useMemo", "SQL: entiende el JOIN de una vez", "Errores comunes con async y await", "Cómo organizar tu primer proyecto"],
  },
  jogo: {
    arena: "Arena de Tanktoons. Usa W, A, S y D para conducir y haz clic para disparar.", foto: "Tanque verde con estrella de Tanktoons", erro: "Tu navegador no pudo abrir la escena 3D.", carregando: "Cargando el tanque…",
    fim: "Arena limpia. ¡Buena puntería!", caixotes: "Cajas", de: "de", mouse: "W, A, S, D para conducir, ratón para apuntar, clic para disparar", toque: "Toca para apuntar y disparar",
  },
};

export const TEXTOS: Record<Idioma, Textos> = { pt, en, es };
export const CODIGO_IDIOMA: Record<Idioma, string> = { pt: "pt-BR", en: "en", es: "es" };
