import type { AdminTab } from "./types";

// ---------------------------------------------------------------------------
// Content for the guided tours: the step decks, plus the handles a step may use to
// drive the app. The engine that measures, spotlights and paginates them lives in
// GuidedTour.tsx - keeping the copy here stops that file from becoming 700 lines of
// translated prose.
//
//   PUBLIC_STEPS - first-run visitor walkthrough (map, search, sharing, how to help).
//   STAFF_STEPS  - volunteer/admin onboarding inside the team panel.
//
// A step whose anchor is missing right now is skipped silently by the engine, which
// is what lets one deck serve every role and screen size: the Voluntarios tab only
// exists for admins, the rescatados bar only when there are rescatados, the zoom
// buttons never on a phone.
// ---------------------------------------------------------------------------

export type L10n = { es: string; en: string; pt: string };

// The handles the tour needs to drive the app. Kept deliberately small: everything
// here is an existing HelpMap function, not new behavior.
export type TourCtl = {
  closeViews: () => void; // setView(null) — an open overlay would cover every target
  showSheet: (open: boolean) => void;
  setFabOpen: (open: boolean) => void;
  clearCenter: () => void; // deselect the center so the "needs" bar is reachable
  openSample: () => void; // open a real record as a live example (no-op if none loaded)
  openDonate: () => void;
  openVolunteer: () => void;
  // --- staff tour only ---
  openAdmin: () => void; // open the team panel
  switchTab: (tab: AdminTab) => void;
  editSample: () => void; // open a real person's edit card (no-op if none loaded)
  clearEdit: () => void; // leave whatever edit form is open, back to the tab list
};

export type TourStep = {
  id: string;
  // data-tour id(s) of the element(s) to spotlight. Several ids = one ring around
  // their union (used for adjacent topbar buttons that read as a single control).
  anchor?: string | string[];
  // Normally a step whose anchor is absent is skipped: pointing at a control this user
  // doesn't have is pointless. `soft` marks the exception — a step that TEACHES something
  // whose example may or may not be on screen right now (the amber contributions counter
  // only exists while an aporte is pending). Absent anchor → shown as a plain card instead
  // of vanishing, so onboarding never silently drops a concept.
  soft?: boolean;
  eyebrow: L10n;
  title: L10n;
  body: L10n;
  hint?: L10n; // "try it" line — shown only when the target is live and tappable
  bullets?: L10n[];
  cta?: "donate" | "volunteer";
  before?: (c: TourCtl) => void;
  after?: (c: TourCtl) => void;
  pad?: number; // extra px around the target rect
  // Path to the doc this step points at (rendered as a link). The public deck sends
  // people to the docs index; the staff deck to the volunteer manual.
  docs?: string;
};

export const PUBLIC_STEPS: TourStep[] = [
  {
    id: "welcome",
    eyebrow: { es: "Bienvenido", en: "Welcome", pt: "Bem-vindo" },
    title: {
      es: "Información para emergencias",
      en: "Information for emergencies",
      pt: "Informação para emergências",
    },
    body: {
      es: "Consulta personas afectadas, refugios, centros de acopio y sus necesidades en un solo lugar. Te vamos a mostrar la app paso a paso: cada paso resalta el botón real, y puedes tocarlo para probarlo.",
      en: "Look up affected people, shelters, collection centers and their needs in one place. We'll walk you through the app step by step: each step highlights the real button, and you can tap it to try it.",
      pt: "Consulte pessoas afetadas, abrigos, centros de arrecadação e suas necessidades em um só lugar. Vamos mostrar o app passo a passo: cada passo destaca o botão real, e você pode tocá-lo para testar.",
    },
    before: (c) => c.closeViews(),
  },
  {
    id: "search",
    anchor: "search",
    eyebrow: { es: "Paso 1", en: "Step 1", pt: "Passo 1" },
    title: { es: "Busca a una persona", en: "Search for a person", pt: "Busque uma pessoa" },
    body: {
      es: "Escribe nombre, apellido o cédula. La búsqueda es local y privada: no registramos a quién buscas. Los menores aparecen sin cédula y sin foto, siempre.",
      en: "Type a first name, surname or ID. The search is local and private: we don't record who you look for. Minors always appear without ID and without a photo.",
      pt: "Digite nome, sobrenome ou CI. A busca é local e privada: não registramos quem você procura. Menores sempre aparecem sem CI e sem foto.",
    },
    hint: { es: "Tócalo y escribe un nombre.", en: "Tap it and type a name.", pt: "Toque e digite um nome." },
  },
  {
    id: "filters",
    anchor: "filters",
    eyebrow: { es: "Paso 2", en: "Step 2", pt: "Passo 2" },
    title: { es: "Filtra por estado y centro", en: "Filter by state and center", pt: "Filtre por estado e centro" },
    body: {
      es: "Elige un estado para acercar el mapa a esa zona, o un centro concreto para ver solo su lista. Los centros están agrupados por tipo: hospitales, refugios, acopios e iniciativas.",
      en: "Pick a state to zoom the map there, or a specific center to see only its list. Centers are grouped by type: hospitals, shelters, collection points and initiatives.",
      pt: "Escolha um estado para aproximar o mapa, ou um centro específico para ver só a sua lista. Os centros estão agrupados por tipo: hospitais, abrigos, pontos de coleta e iniciativas.",
    },
  },
  {
    id: "types",
    anchor: "types",
    eyebrow: { es: "Paso 3", en: "Step 3", pt: "Passo 3" },
    title: { es: "Muestra solo lo que buscas", en: "Show only what you need", pt: "Mostre só o que você procura" },
    body: {
      es: "Cada tipo de punto tiene su color en el mapa. Toca un tipo para mostrar solo ese; tócalo de nuevo para quitarlo. Sin ninguno activo se ven todos.",
      en: "Each point type has its own color on the map. Tap a type to show only that one; tap again to remove it. With none active, all are shown.",
      pt: "Cada tipo de ponto tem sua cor no mapa. Toque em um tipo para mostrar só ele; toque de novo para remover. Sem nenhum ativo, todos aparecem.",
    },
    hint: { es: "Prueba tocando un tipo.", en: "Try tapping a type.", pt: "Experimente tocar em um tipo." },
  },
  {
    id: "map",
    eyebrow: { es: "El mapa", en: "The map", pt: "O mapa" },
    title: { es: "Toca un punto para abrirlo", en: "Tap a point to open it", pt: "Toque em um ponto para abrir" },
    body: {
      es: "El color del pin indica el TIPO de lugar, no el estado de las personas. Cuando varios puntos quedan juntos se agrupan: acércate y se separan.",
      en: "The pin color indicates the TYPE of place, not anyone's status. When several points sit close together they cluster: zoom in and they fan out.",
      pt: "A cor do pin indica o TIPO de lugar, não o estado das pessoas. Quando vários pontos ficam juntos eles se agrupam: aproxime e eles se separam.",
    },
    bullets: [
      {
        es: "Un número en el pin = cuántas personas coinciden con tus filtros.",
        en: "A number on the pin = how many people match your filters.",
        pt: "Um número no pin = quantas pessoas correspondem aos seus filtros.",
      },
      {
        es: "Un corazón ♥ = punto de ayuda (refugio, acopio o iniciativa), no lleva lista de personas.",
        en: "A heart ♥ = a help point (shelter, collection point or initiative); it has no list of people.",
        pt: "Um coração ♥ = ponto de ajuda (abrigo, coleta ou iniciativa); não tem lista de pessoas.",
      },
    ],
    before: (c) => c.showSheet(true),
  },
  {
    id: "sheet",
    anchor: "sheet",
    eyebrow: { es: "La lista", en: "The list", pt: "A lista" },
    title: { es: "Abre, pliega y cuenta", en: "Open, fold and count", pt: "Abra, dobre e conte" },
    body: {
      es: "Aquí abajo aparece la lista del lugar que tocaste. Toca esta barra para abrirla o cerrarla, y el botón de la esquina para plegarla y ver el mapa completo. El número es cuántas personas coinciden con los filtros activos.",
      en: "The list for the place you tapped appears down here. Tap this bar to open or close it, and the corner button to fold it away and see the whole map. The number is how many people match the active filters.",
      pt: "A lista do lugar que você tocou aparece aqui embaixo. Toque nesta barra para abrir ou fechar, e no botão do canto para dobrá-la e ver o mapa inteiro. O número é quantas pessoas correspondem aos filtros ativos.",
    },
    before: (c) => c.showSheet(true),
  },
  {
    id: "read",
    anchor: "ficha",
    eyebrow: { es: "Importante", en: "Important", pt: "Importante" },
    title: { es: "Cómo leer una ficha", en: "How to read a record", pt: "Como ler uma ficha" },
    body: {
      es: "Esta es una ficha real, abierta como ejemplo. Lo primero es la fecha de última actualización: en una emergencia es el dato que más importa. Más abajo están los datos y los botones para compartirla por WhatsApp, Telegram o Instagram.",
      en: "This is a real record, opened as an example. The first thing is the last-updated date: in an emergency that's what matters most. Below it are the details and the buttons to share it via WhatsApp, Telegram or Instagram.",
      pt: "Esta é uma ficha real, aberta como exemplo. O primeiro é a data da última atualização: numa emergência é o dado que mais importa. Abaixo estão os dados e os botões para compartilhar por WhatsApp, Telegram ou Instagram.",
    },
    before: (c) => c.openSample(),
    after: (c) => c.closeViews(),
    bullets: [
      {
        es: "El sello verde ✓ significa que el equipo confirmó ese registro en campo.",
        en: "The green ✓ badge means the team confirmed that record in the field.",
        pt: "O selo verde ✓ significa que a equipe confirmou aquele registro em campo.",
      },
      {
        es: "En una emergencia hay traslados: la lista no garantiza que la persona siga ahí, pero sí la veracidad y la fecha del dato.",
        en: "In an emergency there are transfers: the list doesn't guarantee the person is still there, but it does guarantee the data's veracity and date.",
        pt: "Em uma emergência há transferências: a lista não garante que a pessoa continue lá, mas garante a veracidade e a data do dado.",
      },
      {
        es: "¿Tienes una foto o un dato de alguien de la lista? Desde su ficha puedes aportarlo.",
        en: "Got a photo or detail about someone on the list? You can contribute it from their record.",
        pt: "Tem uma foto ou dado de alguém da lista? Você pode contribuir a partir da ficha.",
      },
    ],
  },
  {
    id: "refbar",
    anchor: "refbar",
    eyebrow: { es: "Ayudar", en: "Help out", pt: "Ajudar" },
    title: { es: "Qué necesita cada punto", en: "What each point needs", pt: "O que cada ponto precisa" },
    body: {
      es: "Refugios, acopios e iniciativas publican lo que necesitan AHORA: agua, medicinas, manos. Ábrelo para ver la lista completa, cómo llegar y compartir una necesidad concreta.",
      en: "Shelters, collection points and initiatives publish what they need RIGHT NOW: water, medicine, hands. Open it for the full list, directions, and to share a specific need.",
      pt: "Abrigos, pontos de coleta e iniciativas publicam o que precisam AGORA: água, remédios, mãos. Abra para ver a lista completa, como chegar e compartilhar uma necessidade.",
    },
    before: (c) => {
      c.clearCenter();
      c.showSheet(true);
    },
    hint: { es: "Ábrelo para ver las necesidades.", en: "Open it to see the needs.", pt: "Abra para ver as necessidades." },
  },
  {
    id: "rescbar",
    anchor: "rescbar",
    eyebrow: { es: "Rescatados", en: "Rescued", pt: "Resgatados" },
    title: { es: "Personas rescatadas con vida", en: "People rescued alive", pt: "Pessoas resgatadas com vida" },
    body: {
      es: "Los equipos de rescate publican aquí a quienes sacaron con vida aunque todavía no se sepa a qué centro fueron trasladados. Es la primera señal de que alguien está vivo.",
      en: "Rescue teams publish here the people they pulled out alive, even before it's known which center they were taken to. It's the first sign that someone is alive.",
      pt: "As equipes de resgate publicam aqui quem foi retirado com vida, mesmo antes de saber para qual centro foi levado. É o primeiro sinal de que alguém está vivo.",
    },
    before: (c) => c.showSheet(true),
  },
  {
    id: "fab",
    anchor: "fab",
    eyebrow: { es: "Colaborar", en: "Collaborate", pt: "Colaborar" },
    title: { es: "Reporta o aporta datos", en: "Report or contribute data", pt: "Reporte ou contribua com dados" },
    body: {
      es: "Dos caminos distintos, no los confundas: «Reportar desaparecido» es para pedirnos que busquemos a alguien. «Aportar datos» es para darnos información de una persona que ya viste o atendiste.",
      en: "Two different paths, don't mix them up: “Report a missing person” asks us to search for someone. “Contribute data” gives us information about a person you saw or treated.",
      pt: "Dois caminhos diferentes, não confunda: «Reportar desaparecido» pede que busquemos alguém. «Contribuir com dados» nos dá informação de uma pessoa que você viu ou atendeu.",
    },
    bullets: [
      {
        es: "Nada de lo que envías se publica solo: el equipo lo revisa y lo cruza con otros reportes antes de aparecer en el mapa.",
        en: "Nothing you send is published on its own: the team reviews it and cross-checks it against other reports before it appears on the map.",
        pt: "Nada do que você envia é publicado sozinho: a equipe revisa e cruza com outros reportes antes de aparecer no mapa.",
      },
      {
        es: "Funciona sin señal: tu envío queda guardado y se manda cuando vuelva la conexión.",
        en: "It works offline: your submission is stored and sent when the connection returns.",
        pt: "Funciona sem sinal: seu envio fica salvo e é enviado quando a conexão voltar.",
      },
    ],
    before: (c) => {
      c.closeViews(); // the FAB doesn't render while an overlay is up
      c.showSheet(false); // …and on a phone the open sheet (z 610) covers it (z 605)
      c.setFabOpen(true);
    },
    after: (c) => c.setFabOpen(false),
    pad: 6,
  },
  {
    id: "donate",
    anchor: "donate",
    eyebrow: { es: "Donar", en: "Donate", pt: "Doar" },
    title: { es: "Apoya a quien está en el terreno", en: "Support those on the ground", pt: "Apoie quem está no terreno" },
    body: {
      es: "Organizaciones que reciben comida y medicinas verificadas, cada una con lo que necesita ahora y cómo donarle directamente. Nosotros no recibimos dinero: la ayuda va directo a ellos.",
      en: "Organizations receiving verified food and medicine, each with what they need now and how to donate to them directly. We don't take money: the help goes straight to them.",
      pt: "Organizações que recebem comida e remédios verificados, cada uma com o que precisa agora e como doar diretamente. Nós não recebemos dinheiro: a ajuda vai direto para eles.",
    },
    cta: "donate",
  },
  {
    id: "volunteer",
    anchor: "volunteer",
    eyebrow: { es: "Súmate", en: "Join us", pt: "Junte-se" },
    title: { es: "¿Eres personal de salud o rescate?", en: "Are you health or rescue staff?", pt: "Você é profissional de saúde ou resgate?" },
    body: {
      es: "Mientras más datos confirmemos, más rápido se llena el mapa. Si eres médico, enfermero, personal de salud o rescatista, postúlate con tu perfil y tus fuentes para darte acceso.",
      en: "The more data we confirm, the faster the map fills in. If you're a doctor, nurse, health worker or rescuer, apply with your profile and sources so we can grant you access.",
      pt: "Quanto mais dados confirmarmos, mais rápido o mapa se preenche. Se você é médico, enfermeiro, profissional de saúde ou resgatista, candidate-se com seu perfil e suas fontes.",
    },
    cta: "volunteer",
  },
  {
    id: "contact",
    anchor: "contact",
    eyebrow: { es: "Escríbenos", en: "Write to us", pt: "Escreva para nós" },
    title: { es: "Habla con el equipo", en: "Talk to the team", pt: "Fale com a equipe" },
    body: {
      es: "¿Un dato mal publicado, un centro que falta, o tu organización quiere aparecer? Escríbenos desde aquí; puedes adjuntar fotos.",
      en: "Wrong data published, a missing center, or your organization wants to be listed? Write to us from here; you can attach photos.",
      pt: "Um dado publicado errado, um centro faltando, ou sua organização quer aparecer? Escreva daqui; você pode anexar fotos.",
    },
  },
  {
    id: "damage",
    anchor: "damage",
    eyebrow: { es: "Capa de daños", en: "Damage layer", pt: "Camada de danos" },
    title: { es: "Ve la zona afectada", en: "See the affected area", pt: "Veja a área afetada" },
    body: {
      es: "Activa esta capa para ver la intensidad sentida y las réplicas registradas sobre el mapa. Se apaga por defecto para no estorbar la búsqueda.",
      en: "Turn this layer on to see felt intensity and recorded aftershocks over the map. It's off by default so it doesn't get in the way of searching.",
      pt: "Ative esta camada para ver a intensidade sentida e as réplicas registradas sobre o mapa. Fica desligada por padrão para não atrapalhar a busca.",
    },
    before: (c) => {
      c.closeViews();
      c.showSheet(false); // sits under the open sheet on a phone (z 605 vs 610)
    },
  },
  {
    id: "locate",
    anchor: "locate",
    eyebrow: { es: "Tu ubicación", en: "Your location", pt: "Sua localização" },
    title: { es: "Centra el mapa donde estás", en: "Center the map where you are", pt: "Centralize o mapa onde você está" },
    body: {
      es: "Para encontrar el punto de ayuda más cercano. Tu ubicación se usa solo en tu teléfono para mover el mapa: no se envía ni se guarda.",
      en: "To find the nearest help point. Your location is used only on your phone to move the map: it is never sent or stored.",
      pt: "Para encontrar o ponto de ajuda mais próximo. Sua localização é usada só no seu telefone para mover o mapa: não é enviada nem armazenada.",
    },
    before: (c) => {
      c.closeViews();
      c.showSheet(false);
    },
  },
  {
    id: "settings",
    anchor: ["lang", "help"],
    eyebrow: { es: "Idioma y ayuda", en: "Language and help", pt: "Idioma e ajuda" },
    title: { es: "Cambia el idioma o repite el tutorial", en: "Change language or replay the tour", pt: "Mude o idioma ou repita o tutorial" },
    body: {
      es: "La app está en español, inglés y portugués. Y el botón «?» vuelve a abrir este tutorial cuando quieras, sin perder nada de lo que estabas haciendo.",
      en: "The app is available in Spanish, English and Portuguese. And the “?” button reopens this tour whenever you want, without losing what you were doing.",
      pt: "O app está em espanhol, inglês e português. E o botão «?» reabre este tutorial quando quiser, sem perder o que você estava fazendo.",
    },
    pad: 4,
  },
  {
    id: "trust",
    eyebrow: { es: "Nuestro compromiso", en: "Our commitment", pt: "Nosso compromisso" },
    title: { es: "Sin fines de lucro y con cuidado", en: "Non-profit and handled with care", pt: "Sem fins lucrativos e com cuidado" },
    body: {
      es: "Somos una iniciativa ciudadana de voluntarios. Esta información existe solo para reunir familias y llevar ayuda donde hace falta.",
      en: "We are a citizen initiative run by volunteers. This information exists only to reunite families and get help where it's needed.",
      pt: "Somos uma iniciativa cidadã de voluntários. Esta informação existe apenas para reunir famílias e levar ajuda onde é necessário.",
    },
    bullets: [
      {
        es: "No cobramos, no mostramos publicidad y nunca vendemos estos datos.",
        en: "We don't charge, we show no ads and we never sell this data.",
        pt: "Não cobramos, não exibimos publicidade e nunca vendemos estes dados.",
      },
      {
        es: "Nunca mostramos la cédula ni la foto de un menor de edad.",
        en: "We never show a minor's ID or photo.",
        pt: "Nunca mostramos o CI nem a foto de um menor de idade.",
      },
      {
        es: "Cada registro publicado como verificado fue confirmado en campo por contactos en centros de salud.",
        en: "Every record published as verified was confirmed in the field by contacts at health centers.",
        pt: "Cada registro publicado como verificado foi confirmado em campo por contatos em centros de saúde.",
      },
    ],
    docs: "/docs",
  },
];


// ---------------------------------------------------------------------------
// Staff deck. Shown once per browser session to volunteers/admins, reopenable from
// the "?" in the panel header. It drives the REAL panel: opens it, switches tabs, and
// even opens a real person's edit card so the Verificado switch is taught where it
// actually lives instead of in the abstract.
//
// Role-aware for free: the Voluntarios tab only renders for admins, so that step just
// skips for a volunteer. Nothing here is gated in code.
// ---------------------------------------------------------------------------
export const STAFF_STEPS: TourStep[] = [
  {
    id: "s-welcome",
    eyebrow: { es: "Eres parte del equipo", en: "You're on the team", pt: "Você faz parte da equipe" },
    title: { es: "Bienvenido, voluntario", en: "Welcome, volunteer", pt: "Bem-vindo, voluntário" },
    body: {
      es: "Gracias por ayudar a reunir familias. Tienes acceso de confianza: lo que publiques se ve de inmediato en el mapa, sin cola de revisión. Por eso te pedimos leer esto antes de tu primer registro. El acceso es revocable en cualquier momento.",
      en: "Thank you for helping reunite families. You have trusted access: what you publish shows on the map immediately, with no review queue. That's why we ask you to read this before your first record. Access can be revoked at any time.",
      pt: "Obrigado por ajudar a reunir famílias. Você tem acesso de confiança: o que publicar aparece no mapa de imediato, sem fila de revisão. Por isso pedimos que leia isto antes do seu primeiro registro. O acesso pode ser revogado a qualquer momento.",
    },
    before: (c) => c.closeViews(),
  },
  {
    id: "s-gear",
    anchor: "staffgear",
    eyebrow: { es: "Tu panel", en: "Your panel", pt: "Seu painel" },
    title: { es: "Aquí entras a trabajar", en: "This is your way in", pt: "É por aqui que você entra" },
    body: {
      es: "Este botón solo aparece para el equipo. El número rojo cuenta lo que espera por ti: aportes del público, reportes y solicitudes pendientes.",
      en: "This button only shows for the team. The red number counts what's waiting for you: public contributions, reports and pending applications.",
      pt: "Este botão só aparece para a equipe. O número vermelho conta o que espera por você: contribuições do público, reportes e solicitações pendentes.",
    },
    hint: { es: "Tócalo para abrirlo.", en: "Tap it to open.", pt: "Toque para abrir." },
  },
  {
    id: "s-tabs",
    anchor: "admtabs",
    eyebrow: { es: "Pestañas", en: "Tabs", pt: "Abas" },
    title: { es: "Tu trabajo, por secciones", en: "Your work, by section", pt: "Seu trabalho, por seções" },
    body: {
      es: "Cada pestaña es un tipo de tarea distinto. Vamos a recorrerlas una por una para que sepas cuándo usar cada cual.",
      en: "Each tab is a different kind of task. We'll go through them one by one so you know when to use each.",
      pt: "Cada aba é um tipo de tarefa diferente. Vamos percorrê-las uma a uma para você saber quando usar cada uma.",
    },
    before: (c) => c.openAdmin(),
  },
  {
    id: "s-news",
    anchor: "tab-novedades",
    eyebrow: { es: "Novedades", en: "Activity", pt: "Novidades" },
    title: { es: "Qué se movió y qué falta", en: "What changed and what's pending", pt: "O que mudou e o que falta" },
    body: {
      es: "El registro de actividad del equipo: quién cambió qué y cuándo. Arriba están las pendientes (aportes, reportes, solicitudes) y al tocarlas saltas directo a resolverlas.",
      en: "The team's activity log: who changed what and when. Pending items (contributions, reports, applications) sit at the top, and tapping one jumps straight to resolving it.",
      pt: "O registro de atividade da equipe: quem mudou o quê e quando. As pendências (contribuições, reportes, solicitações) ficam no topo e tocá-las leva direto para resolvê-las.",
    },
    bullets: [
      {
        es: "Lo que hace la automatización cada 5 minutos aparece como «Sistema (n8n)», no como una persona.",
        en: "What the automation does every 5 minutes shows up as “System (n8n)”, not as a person.",
        pt: "O que a automação faz a cada 5 minutos aparece como «Sistema (n8n)», não como uma pessoa.",
      },
    ],
    before: (c) => {
      c.openAdmin();
      c.switchTab("novedades");
    },
  },
  {
    id: "s-people",
    anchor: "tab-personas",
    eyebrow: { es: "Personas", en: "People", pt: "Pessoas" },
    title: { es: "Agrega y corrige registros", en: "Add and fix records", pt: "Adicione e corrija registros" },
    body: {
      es: "El corazón del trabajo. Busca por nombre o cédula ANTES de agregar a alguien: si ya existe, edítalo en lugar de crear un duplicado que confunde a la familia que busca.",
      en: "The core of the work. Search by name or ID BEFORE adding someone: if the record exists, edit it instead of creating a duplicate that confuses the family searching.",
      pt: "O centro do trabalho. Busque por nome ou CI ANTES de adicionar alguém: se já existe, edite em vez de criar um duplicado que confunde a família que procura.",
    },
    before: (c) => {
      c.openAdmin();
      c.switchTab("personas");
    },
  },
  {
    id: "s-verified",
    anchor: "verified",
    eyebrow: { es: "Verificado", en: "Verified", pt: "Verificado" },
    title: { es: "El interruptor que publica", en: "The switch that publishes", pt: "O interruptor que publica" },
    body: {
      es: "Abrimos una ficha real para mostrártelo. Este interruptor es la puerta: marcar «Sí» publica la foto y el estatus (incluido fallecido) y le pone el sello verde. Márcalo solo con lo que confirmaste tú en campo o con una fuente del centro de salud.",
      en: "We opened a real record to show you. This switch is the gate: setting it to “Yes” publishes the photo and the status (including deceased) and adds the green badge. Only set it for what you confirmed yourself in the field, or with a source at the health center.",
      pt: "Abrimos uma ficha real para mostrar. Este interruptor é a porta: marcar «Sim» publica a foto e o status (inclusive falecido) e adiciona o selo verde. Marque apenas o que você confirmou em campo ou com uma fonte do centro de saúde.",
    },
    bullets: [
      {
        es: "Sin verificar, el registro igual aparece en la lista, solo que sin foto. No es un borrador oculto.",
        en: "Unverified, the record still appears in the list, just without a photo. It is not a hidden draft.",
        pt: "Sem verificar, o registro ainda aparece na lista, só que sem foto. Não é um rascunho oculto.",
      },
      {
        es: "Si dudas, déjalo sin verificar y pregunta. Un dato falso publicado hace más daño que un dato que falta.",
        en: "If in doubt, leave it unverified and ask. A false published record does more harm than a missing one.",
        pt: "Na dúvida, deixe sem verificar e pergunte. Um dado falso publicado faz mais dano que um dado ausente.",
      },
    ],
    before: (c) => {
      c.openAdmin();
      c.switchTab("personas");
      c.editSample();
    },
    after: (c) => c.clearEdit(),
  },
  {
    id: "s-contribs",
    anchor: "aportes",
    soft: true, // the amber counter only exists while an aporte is pending
    eyebrow: { es: "Aportes del público", en: "Public contributions", pt: "Contribuições do público" },
    title: { es: "Ponle cara a un registro", en: "Put a face to a record", pt: "Dê um rosto a um registro" },
    body: {
      es: "Cualquiera puede enviar una foto o un dato sobre alguien de la lista. Cuando llega uno, el registro muestra un contador ámbar aquí en Personas: ábrelo con el lápiz y aprueba o rechaza dentro de la ficha.",
      en: "Anyone can send a photo or a detail about someone on the list. When one arrives, the record shows an amber counter here in People: open it with the pencil and approve or reject inside the record.",
      pt: "Qualquer pessoa pode enviar uma foto ou um dado sobre alguém da lista. Quando chega uma, o registro mostra um contador âmbar aqui em Pessoas: abra com o lápis e aprove ou rejeite dentro da ficha.",
    },
    bullets: [
      {
        es: "Aprobar una foto no verifica el registro: la foto se hace pública solo si además está verificado.",
        en: "Approving a photo doesn't verify the record: the photo goes public only if the record is also verified.",
        pt: "Aprovar uma foto não verifica o registro: a foto fica pública só se o registro também estiver verificado.",
      },
      {
        es: "Corrobora una cara antes de aprobarla. Una foto equivocada sobre un nombre es cruel con dos familias.",
        en: "Corroborate a face before approving it. A wrong photo on a name is cruel to two families.",
        pt: "Corrobore um rosto antes de aprovar. Uma foto errada sobre um nome é cruel com duas famílias.",
      },
    ],
    before: (c) => {
      c.openAdmin();
      c.switchTab("personas");
    },
  },
  {
    id: "s-centers",
    anchor: "tab-centros",
    eyebrow: { es: "Centros", en: "Centers", pt: "Centros" },
    title: {
      es: "Hospitales, refugios, acopios e iniciativas",
      en: "Hospitals, shelters, collection points, initiatives",
      pt: "Hospitais, abrigos, coletas e iniciativas",
    },
    body: {
      es: "Aquí agregas y editas los puntos del mapa. Al guardar uno, VERIFICA EL PIN: un pin mal puesto manda a una familia asustada al lugar equivocado.",
      en: "Here you add and edit the points on the map. When you save one, CHECK THE PIN: a misplaced pin sends a frightened family to the wrong place.",
      pt: "Aqui você adiciona e edita os pontos do mapa. Ao salvar um, VERIFIQUE O PIN: um pin errado manda uma família assustada para o lugar errado.",
    },
    bullets: [
      {
        es: "En refugios, acopios e iniciativas aparece el bloque «Necesidades»: qué reciben, qué necesitan ahora y si el punto sigue abierto, lleno o cerrado.",
        en: "For shelters, collection points and initiatives a “Needs” block appears: what they receive, what they need now, and whether the point is still open, full or closed.",
        pt: "Em abrigos, coletas e iniciativas aparece o bloco «Necessidades»: o que recebem, o que precisam agora e se o ponto segue aberto, lotado ou fechado.",
      },
      {
        es: "Marcar un punto como cerrado es tan útil como agregar uno nuevo: lo saca de la lista de ayuda para que nadie vaya en balde.",
        en: "Marking a point closed is as useful as adding a new one: it leaves the help list so nobody travels there for nothing.",
        pt: "Marcar um ponto como fechado é tão útil quanto adicionar um novo: sai da lista de ajuda para ninguém ir à toa.",
      },
      {
        es: "Borrar un centro es solo para administradores: al borrarlo se van también las personas que tenía.",
        en: "Deleting a center is admin-only: deleting it also removes the people it held.",
        pt: "Excluir um centro é só para administradores: excluí-lo também remove as pessoas que tinha.",
      },
    ],
    before: (c) => {
      c.openAdmin();
      c.switchTab("centros");
    },
  },
  {
    id: "s-lists",
    anchor: "tab-listas",
    eyebrow: { es: "Subir listas", en: "Upload lists", pt: "Enviar listas" },
    title: { es: "Fotografía la lista de papel", en: "Photograph the paper list", pt: "Fotografe a lista de papel" },
    body: {
      es: "En el terreno las listas se escriben a mano. Elige el centro, la fecha a la que corresponde el dato, y fotografía TODAS las páginas de una vez: se envían una por una al equipo, que las procesa.",
      en: "In the field, lists are handwritten. Pick the center, the date the data corresponds to, and photograph ALL the pages at once: they're sent one by one to the team, which processes them.",
      pt: "No terreno as listas são escritas à mão. Escolha o centro, a data a que o dado corresponde, e fotografe TODAS as páginas de uma vez: são enviadas uma a uma para a equipe, que as processa.",
    },
    bullets: [
      {
        es: "La fecha del dato NO es la de hoy: es el día al que corresponde la lista. En el terreno suele llegar días tarde.",
        en: "The data date is NOT today's: it's the day the list corresponds to. In the field it often arrives days late.",
        pt: "A data do dado NÃO é a de hoje: é o dia a que a lista corresponde. No terreno costuma chegar dias depois.",
      },
      {
        es: "Si una foto falla, el aviso te dice cuántas sí se enviaron, para que reintentes solo las que faltaron.",
        en: "If one photo fails, the notice tells you how many did go through, so you retry only the ones that didn't.",
        pt: "Se uma foto falhar, o aviso diz quantas foram enviadas, para você repetir só as que faltaram.",
      },
    ],
    before: (c) => {
      c.openAdmin();
      c.switchTab("listas");
    },
  },
  {
    id: "s-rescued",
    anchor: "tab-rescatados",
    eyebrow: { es: "Rescatados", en: "Rescued", pt: "Resgatados" },
    title: { es: "Sacado con vida, aún sin centro", en: "Pulled out alive, no center yet", pt: "Retirado com vida, ainda sem centro" },
    body: {
      es: "Para publicar a alguien rescatado cuando todavía no sabes a dónde lo llevaron. Es la primera señal de vida que recibe una familia. No lleva pin en el mapa, porque aún no hay lugar que marcar.",
      en: "To publish someone rescued when you still don't know where they were taken. It's the first sign of life a family gets. It has no map pin, because there's no place to mark yet.",
      pt: "Para publicar alguém resgatado quando você ainda não sabe para onde foi levado. É o primeiro sinal de vida que a família recebe. Não tem pin no mapa, porque ainda não há lugar a marcar.",
    },
    bullets: [
      {
        es: "Cuando sepas a qué centro llegó, usa «Trasladar»: pasa a ser una persona del mapa y sale de esta lista.",
        en: "Once you know which center they reached, use “Transfer”: they become a person on the map and leave this list.",
        pt: "Quando souber a que centro chegou, use «Transferir»: passa a ser uma pessoa do mapa e sai desta lista.",
      },
    ],
    before: (c) => {
      c.openAdmin();
      c.switchTab("rescatados");
    },
  },
  {
    id: "s-reports",
    anchor: "tab-reportes",
    eyebrow: { es: "Reportes", en: "Reports", pt: "Reportes" },
    title: { es: "Familias que buscan a alguien", en: "Families searching for someone", pt: "Famílias procurando alguém" },
    body: {
      es: "Aquí llega quien reporta un desaparecido desde la app. Son PISTAS, no registros: nunca aparecen en el mapa. Búscalo en nuestros datos y marca el reporte como revisado, o ciérralo.",
      en: "This is where someone reporting a missing person from the app lands. They are LEADS, not records: they never appear on the map. Search our data and mark the report reviewed, or close it.",
      pt: "Aqui chega quem reporta um desaparecido pelo app. São PISTAS, não registros: nunca aparecem no mapa. Busque nos nossos dados e marque o reporte como revisado, ou feche-o.",
    },
    before: (c) => {
      c.openAdmin();
      c.switchTab("reportes");
    },
  },
  {
    id: "s-volunteers",
    anchor: "tab-voluntarios",
    eyebrow: { es: "Voluntarios", en: "Volunteers", pt: "Voluntários" },
    title: { es: "Aprobar quién entra", en: "Approve who gets in", pt: "Aprovar quem entra" },
    body: {
      es: "Solo para administradores. Aquí se aprueban las postulaciones: aprobar da acceso inmediato y le envía el manual por correo. Rechazar borra la cuenta que quedó colgando.",
      en: "Admins only. Applications are approved here: approving grants access immediately and emails them the manual. Rejecting deletes the dangling account.",
      pt: "Apenas administradores. As candidaturas são aprovadas aqui: aprovar concede acesso imediato e envia o manual por e-mail. Rejeitar apaga a conta pendente.",
    },
    before: (c) => {
      c.openAdmin();
      c.switchTab("voluntarios");
    },
  },
  {
    id: "s-rules",
    eyebrow: { es: "Reglas que no se rompen", en: "Rules that don't bend", pt: "Regras que não se quebram" },
    title: { es: "Lo que protegemos siempre", en: "What we always protect", pt: "O que sempre protegemos" },
    body: {
      es: "Esta base de datos existe para reunir familias, pero mal usada sirve para estafar o para encontrar a alguien con malas intenciones. Por eso hay límites que la app hace cumplir aunque te equivoques.",
      en: "This database exists to reunite families, but misused it can enable fraud or help someone find a person with bad intent. That's why there are limits the app enforces even when you slip.",
      pt: "Este banco de dados existe para reunir famílias, mas mal usado serve para fraudar ou para encontrar alguém com má intenção. Por isso há limites que o app faz cumprir mesmo se você errar.",
    },
    bullets: [
      {
        es: "Menores: nunca se publica su cédula ni su foto. Aunque las escribas, el sistema las quita.",
        en: "Minors: their ID and photo are never published. Even if you enter them, the system strips them.",
        pt: "Menores: o CI e a foto nunca são publicados. Mesmo que você os escreva, o sistema os remove.",
      },
      {
        es: "El barrio de origen y el servicio médico nunca son públicos: nombre + foto + dónde vive es un mapa para quien quiera hacer daño.",
        en: "Home neighborhood and medical ward are never public: name + photo + where they live is a map for anyone meaning harm.",
        pt: "O bairro de origem e o serviço médico nunca são públicos: nome + foto + onde mora é um mapa para quem quiser fazer mal.",
      },
      {
        es: "Fallecidos: trátalos con cuidado y publícalos solo verificados. Detrás de cada uno hay una familia leyendo.",
        en: "Deceased: handle with care and publish them only verified. Behind each one there's a family reading.",
        pt: "Falecidos: trate com cuidado e publique apenas verificados. Atrás de cada um há uma família lendo.",
      },
      {
        es: "Todo lo que haces queda registrado con tu nombre en Novedades. No es vigilancia: es lo que nos permite confiar y publicar en vivo.",
        en: "Everything you do is logged under your name in Activity. It isn't surveillance: it's what lets us trust you and publish live.",
        pt: "Tudo o que você faz fica registrado com seu nome em Novidades. Não é vigilância: é o que nos permite confiar e publicar ao vivo.",
      },
    ],
  },
  {
    id: "s-end",
    eyebrow: { es: "Listo", en: "All set", pt: "Pronto" },
    title: { es: "A trabajar", en: "Get to work", pt: "Mãos à obra" },
    body: {
      es: "El botón «?» del panel vuelve a abrir esta guía cuando la necesites, y el manual completo está en la documentación. Si algo no cuadra, escríbenos antes de publicar.",
      en: "The “?” button in the panel reopens this guide whenever you need it, and the full manual is in the documentation. If something doesn't add up, write to us before publishing.",
      pt: "O botão «?» do painel reabre este guia quando precisar, e o manual completo está na documentação. Se algo não bate, escreva para nós antes de publicar.",
    },
    docs: "/docs/manual-voluntario",
    // Hand the app back the way we found it: the tour opened the panel, not the user.
    after: (c) => c.closeViews(),
  },
];
