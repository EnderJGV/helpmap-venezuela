// Content for the documentation pages (rendered by app/docs/[slug]/page.tsx).
// Bilingual (Spanish base, English secondary). Faithful to CLAUDE.md, the in-app
// copy and the SOPs — does not over-claim. The roadmap is a separate custom page
// (app/docs/roadmap); these are the text/bullet docs.

import type { LS } from "./roadmap";

export interface DocBlock {
  label?: LS;
  text?: LS;
  bullets?: LS[];
  // Optional outbound link(s) rendered as chips under the block (repo, profiles).
  link?: { href: string; label: LS };
  links?: { href: string; label: LS }[];
}

export interface DocSection {
  heading: LS;
  blocks: DocBlock[];
}

export interface DocPage {
  slug: string;
  title: LS;
  intro: LS;
  sections: DocSection[];
}

export const DOCS: DocPage[] = [
  // ---------------------------------------------------------------- Guía de uso
  // Full user manual. Covers every public-facing feature, but ordered by what a
  // frightened person needs FIRST — the essentials are sections 1-4; everything
  // after is reference. Labels are quoted verbatim from data.ts (T.es) so the doc
  // matches the UI; if you rename a control there, rename it here too.
  {
    slug: "guia",
    title: { es: "Guía de uso", en: "Usage guide", pt: "Guia de uso" },
    intro: {
      es: "Todo lo que HelpMap VE puede hacer, explicado paso a paso. No hace falta leerlo completo: con los primeros cuatro apartados ya puedes buscar a alguien. El resto está aquí para cuando lo necesites.",
      en: "Everything HelpMap VE can do, explained step by step. You don't need to read it all: the first four sections are enough to search for someone. The rest is here for when you need it.",
      pt: "Tudo o que o HelpMap VE pode fazer, explicado passo a passo. Não precisa ler tudo: com as quatro primeiras seções você já consegue procurar alguém. O resto está aqui para quando precisar.",
    },
    sections: [
      {
        heading: { es: "Lo esencial en un minuto", en: "The essentials in one minute", pt: "O essencial em um minuto" },
        blocks: [
          {
            bullets: [
              { es: "Para buscar a una persona: escribe su nombre o su cédula arriba.", en: "To search for a person: type their name or ID number at the top.", pt: "Para procurar uma pessoa: escreva o nome ou o documento lá em cima." },
              { es: "Para ver quién está en un lugar: toca ese punto en el mapa.", en: "To see who is at a place: tap that point on the map.", pt: "Para ver quem está em um lugar: toque nesse ponto do mapa." },
              { es: "Para ayudar a que la encuentren: abre su ficha y toca \"Compartir\".", en: "To help someone be found: open their record and tap \"Compartir\" (Share).", pt: "Para ajudar a encontrá-la: abra a ficha e toque em \"Compartir\" (Compartilhar)." },
            ],
          },
          {
            label: { es: "Ojo", en: "Note", pt: "Atenção" },
            text: {
              es: "Al abrir la app no verás ninguna lista todavía. Es a propósito: la pantalla dice \"Busca un nombre o cédula, o toca un centro en el mapa para ver la lista\". La lista aparece cuando buscas algo o eliges un centro.",
              en: "When you open the app you won't see a list yet. That's on purpose: the screen says to search for a name or tap a centre. The list appears once you search or pick a centre.",
              pt: "Ao abrir o app você ainda não verá nenhuma lista. Isso é proposital: a tela pede que você busque um nome ou toque em um centro no mapa. A lista aparece quando você pesquisa algo ou escolhe um centro.",
            },
          },
        ],
      },
      {
        heading: { es: "1. Buscar a una persona", en: "1. Search for a person", pt: "1. Procurar uma pessoa" },
        blocks: [
          {
            text: {
              es: "Arriba está la barra \"Buscar por nombre, apellido o cédula\". Escribe y la lista se filtra sola mientras tecleas. La búsqueda mira los tres datos: nombres, apellidos y cédula. No busca por hospital, municipio ni edad.",
              en: "At the top is the \"Search by name, surname or ID\" bar. Type and the list filters as you go. The search looks at three fields: first names, surnames and ID number. It does not search by hospital, municipality or age.",
              pt: "No topo está a barra \"Buscar por nome, sobrenome ou documento\". Digite e a lista vai se filtrando sozinha. A busca olha três dados: nomes, sobrenomes e documento. Não busca por hospital, município nem idade.",
            },
          },
          {
            bullets: [
              { es: "No importan los acentos ni las mayúsculas: \"jose\" encuentra a \"José\".", en: "Accents and capitals don't matter: \"jose\" finds \"José\".", pt: "Acentos e maiúsculas não importam: \"jose\" encontra \"José\"." },
              { es: "Puedes escribir solo una parte: \"gonz\" encuentra a \"González\".", en: "You can type just a fragment: \"gonz\" finds \"González\".", pt: "Você pode escrever só um pedaço: \"gonz\" encontra \"González\"." },
              { es: "Si no seleccionaste ningún centro, busca en todos a la vez.", en: "If you haven't selected a centre, it searches across all of them at once.", pt: "Se você não selecionou nenhum centro, ele busca em todos ao mesmo tempo." },
            ],
          },
          {
            label: { es: "Si buscas por cédula", en: "If you search by ID", pt: "Se você busca pelo documento" },
            text: {
              es: "Escribe los números reales. En pantalla la cédula aparece tapada por seguridad (V-••••••789), pero eso es solo lo que se muestra: la búsqueda necesita los dígitos completos, no los puntos.",
              en: "Type the real digits. On screen the ID is shown masked for safety (V-••••••789), but that's only the display: the search needs the full digits, not the dots.",
              pt: "Escreva os números reais. Na tela o documento aparece oculto por segurança (V-••••••789), mas isso é só o que se mostra: a busca precisa dos dígitos completos, não dos pontinhos.",
            },
          },
          {
            label: { es: "Si no aparece", en: "If nothing appears", pt: "Se não aparecer" },
            text: {
              es: "Prueba solo el apellido, o solo el nombre. Si escribes dos palabras, ponlas en el orden nombre y luego apellido. Si aun así no está, no significa que le haya pasado algo: puede que ese centro todavía no nos haya pasado su lista. Usa \"Reportar desaparecido\" (apartado 10) para que el equipo la busque por ti.",
              en: "Try just the surname, or just the first name. If you type two words, put the first name before the surname. If they're still not there it doesn't mean something happened to them: that centre may simply not have sent us its list yet. Use \"Report a missing person\" (section 10) so the team searches for you.",
              pt: "Tente só o sobrenome, ou só o nome. Se escrever duas palavras, coloque primeiro o nome e depois o sobrenome. Se mesmo assim não aparecer, isso não significa que aconteceu algo: pode ser que aquele centro ainda não tenha nos enviado a lista. Use \"Reportar desaparecido\" (seção 10) para que a equipe procure por você.",
            },
          },
        ],
      },
      {
        heading: { es: "2. Leer la lista de resultados", en: "2. Reading the results list", pt: "2. Ler a lista de resultados" },
        blocks: [
          {
            text: {
              es: "Cada persona aparece en una tarjeta con su foto o sus iniciales, su nombre, la edad y el sexo, el centro donde está y su estatus. Las más recientemente actualizadas salen de primero.",
              en: "Each person appears on a card with their photo or initials, name, age and sex, the centre they're at and their status. The most recently updated ones come first.",
              pt: "Cada pessoa aparece em um cartão com a foto ou as iniciais, o nome, a idade e o sexo, o centro onde está e o status. As atualizadas mais recentemente aparecem primeiro.",
            },
          },
          {
            label: { es: "Los tres estatus", en: "The three statuses", pt: "Os três status" },
            bullets: [
              { es: "Ingresado (azul): está en el centro.", en: "Admitted (blue): they are at the centre.", pt: "Internado (azul): está no centro." },
              { es: "De alta (verde): ya salió.", en: "Discharged (green): they have been released.", pt: "Alta (verde): já saiu." },
              { es: "Fallecido (gris): usamos un gris sobrio, nunca rojo ni alarmante, y solo se publica cuando está confirmado.", en: "Deceased (grey): we use a sober grey, never red or alarming, and it is only published once confirmed.", pt: "Falecido (cinza): usamos um cinza sóbrio, nunca vermelho nem alarmante, e só é publicado quando está confirmado." },
            ],
          },
          {
            label: { es: "El visto verde", en: "The green check", pt: "O visto verde" },
            text: {
              es: "Un check verde junto al nombre significa que nuestro equipo confirmó ese dato directamente con el centro o con la familia. Si no lo tiene, el dato viene de una fuente automatizada y todavía puede tener errores.",
              en: "A green check next to the name means our team confirmed that record directly with the centre or the family. Without it, the record comes from an automated source and may still contain errors.",
              pt: "Um visto verde ao lado do nome significa que nossa equipe confirmou esse dado diretamente com o centro ou com a família. Sem ele, o dado vem de uma fonte automatizada e ainda pode ter erros.",
            },
          },
          {
            label: { es: "Arriba de la lista", en: "Above the list", pt: "Acima da lista" },
            text: {
              es: "Verás cuántas personas hay y una línea como \"Lista actualizada hace 6 h\". Esa hora es la del dato más reciente de toda la lista, no la de cada persona: la fecha exacta de una persona está en su ficha.",
              en: "You'll see how many people there are and a line like \"List updated 6 h ago\". That time refers to the most recent record in the whole list, not to each person: an individual's exact date is on their record card.",
              pt: "Você verá quantas pessoas há e uma linha como \"Lista atualizada há 6 h\". Esse horário é o do dado mais recente de toda a lista, não o de cada pessoa: a data exata de uma pessoa está na ficha dela.",
            },
          },
        ],
      },
      {
        heading: { es: "3. La ficha de la persona", en: "3. The person's record card", pt: "3. A ficha da pessoa" },
        blocks: [
          {
            text: {
              es: "Toca una tarjeta y se abre la ficha completa. Lo primero que verás, en grande, es cuándo se actualizó ese dato por última vez. Lo pusimos de primero a propósito: en una emergencia hay traslados constantes y la fecha es tan importante como el dato.",
              en: "Tap a card and the full record opens. The first thing you'll see, in large type, is when that record was last updated. We put it first on purpose: in an emergency there are constant transfers, and the date matters as much as the data.",
              pt: "Toque em um cartão e a ficha completa se abre. A primeira coisa que você verá, em destaque, é quando esse dado foi atualizado pela última vez. Colocamos isso primeiro de propósito: em uma emergência há transferências constantes, e a data é tão importante quanto o dado.",
            },
          },
          {
            text: {
              es: "Debajo están los datos: estatus, cédula, edad, sexo, centro, tipo de centro, municipio, estado y si está verificado. Si el dato salió de una lista con fecha propia, verás también \"Fecha de la lista\". Junto a \"Verificado\" hay un botón de información que explica qué significa.",
              en: "Below are the details: status, ID, age, sex, centre, centre type, municipality, state and whether it's verified. If the record came from a dated list, you'll also see \"List date\". Next to \"Verified\" there's an info button explaining what it means.",
              pt: "Abaixo estão os dados: status, documento, idade, sexo, centro, tipo de centro, município, estado e se está verificado. Se o dado veio de uma lista com data própria, você verá também \"Data da lista\". Ao lado de \"Verificado\" há um botão de informação que explica o que isso significa.",
            },
          },
          {
            label: { es: "Lo que la ficha promete y lo que no", en: "What the record does and doesn't promise", pt: "O que a ficha promete e o que não promete" },
            text: {
              es: "Al final hay un aviso que conviene leer una vez: esta lista NO garantiza que la persona siga en ese centro, porque puede haber sido trasladada. Lo que sí garantizamos es que el dato publicado es veraz y que su fecha es la que dice. Úsala como herramienta de búsqueda, no como una certeza.",
              en: "At the bottom there's a notice worth reading once: this list does NOT guarantee the person is still at that centre, since they may have been transferred. What we do guarantee is that the published record is truthful and its date is accurate. Use it as a search tool, not as a certainty.",
              pt: "No final há um aviso que vale a pena ler uma vez: esta lista NÃO garante que a pessoa continue naquele centro, porque pode ter sido transferida. O que garantimos é que o dado publicado é verdadeiro e que a data é a que está indicada. Use-a como ferramenta de busca, não como uma certeza.",
            },
          },
          {
            label: { es: "Los botones", en: "The buttons", pt: "Os botões" },
            bullets: [
              { es: "Compartir: manda la ficha por WhatsApp, Telegram o Instagram.", en: "Share: send the record via WhatsApp, Telegram or Instagram.", pt: "Compartilhar: envia a ficha por WhatsApp, Telegram ou Instagram." },
              { es: "Aportar foto / info: si conoces a esa persona y puedes agregar algo (apartado 11).", en: "Contribute photo / info: if you know that person and can add something (section 11).", pt: "Contribuir com foto / info: se você conhece essa pessoa e pode acrescentar algo (seção 11)." },
              { es: "Ver en el mapa: te lleva al punto donde está el centro.", en: "See on the map: takes you to the centre's location.", pt: "Ver no mapa: leva você ao ponto onde está o centro." },
              { es: "Cómo llegar: abre la ruta en Google Maps.", en: "Directions: opens the route in Google Maps.", pt: "Como chegar: abre a rota no Google Maps." },
              { es: "WhatsApp y Llamar: aparecen solo si ese centro nos dio un número de contacto.", en: "WhatsApp and Call: these appear only if that centre gave us a contact number.", pt: "WhatsApp e Ligar: aparecem só se aquele centro nos deu um número de contato." },
            ],
          },
        ],
      },
      {
        heading: { es: "4. El mapa", en: "4. The map", pt: "4. O mapa" },
        blocks: [
          {
            text: {
              es: "Cada punto es un centro. Toca uno y verás abajo quién está reportado ahí; tócalo otra vez para soltarlo. Los hospitales llevan su nombre escrito al lado.",
              en: "Each pin is a centre. Tap one and you'll see who is reported there; tap it again to deselect. Hospitals show their name beside the pin.",
              pt: "Cada ponto é um centro. Toque em um e verá embaixo quem está registrado ali; toque de novo para soltá-lo. Os hospitais mostram o nome ao lado do ponto.",
            },
          },
          {
            label: { es: "El color es el tipo de lugar, no la gravedad", en: "The colour means the type of place, not severity", pt: "A cor é o tipo de lugar, não a gravidade" },
            text: {
              es: "Rojo es hospital, ámbar refugio, morado centro de acopio, verde azulado comedor, rosa iniciativa civil y gris morgue. El color nunca indica qué tan grave está la gente adentro. Los botones de tipo que están debajo del buscador te sirven de leyenda: cada uno tiene el color de su tipo.",
              en: "Red is hospital, amber shelter, purple donation centre, teal free kitchen, rose civic initiative and grey morgue. The colour never indicates how serious things are inside. The type buttons under the search bar double as the legend: each carries its type's colour.",
              pt: "Vermelho é hospital, âmbar abrigo, roxo ponto de coleta, verde-azulado cozinha comunitária, rosa iniciativa civil e cinza necrotério. A cor nunca indica a gravidade do estado das pessoas lá dentro. Os botões de tipo abaixo da busca servem de legenda: cada um tem a cor do seu tipo.",
            },
          },
          {
            label: { es: "El número dentro del punto", en: "The number inside the pin", pt: "O número dentro do ponto" },
            text: {
              es: "Es cuántas personas de ese centro cumplen con lo que estás filtrando en ese momento. Si cambias la búsqueda o los filtros, el número cambia. Cuando un punto queda en cero se ve más tenue.",
              en: "It's how many people at that centre match what you're currently filtering. If you change the search or the filters, the number changes. A pin that drops to zero fades out.",
              pt: "É quantas pessoas daquele centro correspondem ao que você está filtrando naquele momento. Se você muda a busca ou os filtros, o número muda. Quando um ponto fica em zero, ele aparece mais apagado.",
            },
          },
          {
            label: { es: "El corazón", en: "The heart", pt: "O coração" },
            text: {
              es: "Los refugios, comedores, centros de acopio e iniciativas muestran un corazón en vez de un número. No llevan lista de personas, y un \"0\" haría parecer que están cerrados o vacíos cuando no lo están.",
              en: "Shelters, free kitchens, donation centres and initiatives show a heart instead of a number. They don't keep a list of people, and a \"0\" would make them look closed or empty when they aren't.",
              pt: "Abrigos, cozinhas comunitárias, pontos de coleta e iniciativas mostram um coração em vez de um número. Eles não têm lista de pessoas, e um \"0\" faria parecer que estão fechados ou vazios quando não estão.",
            },
          },
          {
            label: { es: "Puntos agrupados", en: "Grouped pins", pt: "Pontos agrupados" },
            text: {
              es: "Cuando hay muchos centros juntos, el mapa los agrupa en un punto más grande con la cantidad. Tócalo y se abre acercando el mapa. A partir de cierto acercamiento siempre verás los puntos uno por uno.",
              en: "When many centres sit close together the map groups them into a larger pin with a count. Tap it and the map zooms in. Past a certain zoom level you'll always see the pins individually.",
              pt: "Quando há muitos centros juntos, o mapa os agrupa em um ponto maior com a quantidade. Toque nele e o mapa se aproxima. A partir de certo zoom você sempre verá os pontos um a um.",
            },
          },
          {
            text: {
              es: "En el teléfono el mapa se acerca y se aleja con los dedos; en computadora hay botones + y −.",
              en: "On a phone you pinch to zoom; on a computer there are + and − buttons.",
              pt: "No celular o mapa aproxima e afasta com os dedos; no computador há botões + e −.",
            },
          },
        ],
      },
      {
        heading: { es: "5. Filtrar lo que ves", en: "5. Filtering what you see", pt: "5. Filtrar o que você vê" },
        blocks: [
          {
            label: { es: "Por estado", en: "By state", pt: "Por estado" },
            text: {
              es: "El selector \"Todos los estados\" mueve el mapa hacia el estado que elijas y limita la lista a ese estado. No borra los puntos de los demás estados: los deja visibles pero apagados, para que no pierdas la referencia de dónde estás.",
              en: "The \"All states\" picker moves the map to the state you choose and limits the list to it. It doesn't remove the other states' pins: it leaves them visible but dimmed so you keep your bearings.",
              pt: "O seletor \"Todos os estados\" move o mapa para o estado que você escolher e limita a lista a esse estado. Ele não apaga os pontos dos outros estados: deixa-os visíveis, porém esmaecidos, para você não perder a referência de onde está.",
            },
          },
          {
            label: { es: "Por centro", en: "By centre", pt: "Por centro" },
            text: {
              es: "El selector \"Todos los centros\" tiene su propio buscador y agrupa los lugares por tipo. Al elegir uno, el mapa vuela hasta él y la lista se limita a ese lugar.",
              en: "The \"All centres\" picker has its own search box and groups places by type. Pick one and the map flies to it, limiting the list to that place.",
              pt: "O seletor \"Todos os centros\" tem sua própria busca e agrupa os lugares por tipo. Ao escolher um, o mapa voa até ele e a lista se limita àquele lugar.",
            },
          },
          {
            label: { es: "Por tipo de lugar", en: "By type of place", pt: "Por tipo de lugar" },
            text: {
              es: "Los botones de colores (Hospital, Refugio, Morgue, Centro de acopio, Comedor, Iniciativa civil) sí esconden puntos del mapa. Puedes activar varios a la vez. Si no activas ninguno, se ven todos; toca otra vez uno activo para apagarlo.",
              en: "The coloured buttons (Hospital, Shelter, Morgue, Donation centre, Free kitchen, Civic initiative) do hide pins from the map. You can turn on several at once. With none active you see them all; tap an active one again to turn it off.",
              pt: "Os botões coloridos (Hospital, Abrigo, Necrotério, Ponto de coleta, Cozinha comunitária, Iniciativa civil) esses sim escondem pontos do mapa. Você pode ativar vários ao mesmo tempo. Se não ativar nenhum, aparecem todos; toque de novo em um ativo para desligá-lo.",
            },
          },
          {
            label: { es: "Por estatus", en: "By status", pt: "Por status" },
            text: {
              es: "Los botones Todos / Ingresado / De alta / Fallecido aparecen solo cuando tienes seleccionado un hospital, que es donde tienen sentido. Si cambias a un refugio o un centro de acopio, el filtro se quita solo para que no esconda resultados sin que te des cuenta.",
              en: "The All / Admitted / Discharged / Deceased buttons appear only when a hospital is selected, which is where they make sense. If you switch to a shelter or donation centre the filter clears itself so it can't hide results without you noticing.",
              pt: "Os botões Todos / Internado / Alta / Falecido aparecem só quando você tem um hospital selecionado, que é onde fazem sentido. Se você muda para um abrigo ou ponto de coleta, o filtro se limpa sozinho para não esconder resultados sem você perceber.",
            },
          },
        ],
      },
      {
        heading: { es: "6. Mi ubicación y la capa de daños", en: "6. My location and the damage layer", pt: "6. Minha localização e a camada de danos" },
        blocks: [
          {
            label: { es: "Mi ubicación", en: "My location", pt: "Minha localização" },
            text: {
              es: "El botón redondo con la mira te centra el mapa donde estás y pinta un punto azul con un círculo alrededor (ese círculo es el margen de error del GPS). Solo funciona si tocas el botón: la app nunca te ubica sola. Si tu navegador tiene el permiso bloqueado, te lo avisará.",
              en: "The round crosshair button centres the map on you and draws a blue dot with a circle around it (that circle is the GPS margin of error). It only runs when you tap it: the app never locates you on its own. If your browser has the permission blocked, it will tell you.",
              pt: "O botão redondo com a mira centraliza o mapa onde você está e desenha um ponto azul com um círculo em volta (esse círculo é a margem de erro do GPS). Só funciona se você tocar no botão: o app nunca localiza você sozinho. Se o seu navegador estiver com a permissão bloqueada, ele avisa.",
            },
          },
          {
            label: { es: "Daños", en: "Damage", pt: "Danos" },
            text: {
              es: "El botón \"Daños\" enciende una capa de calor que muestra en qué zona se sintió más fuerte el sismo, y marca las réplicas registradas. Viene apagada. La leyenda \"Intensidad sentida\" va de Leve a Severa, e indica de dónde salieron los datos: del servicio sismológico USGS, o \"Datos preliminares\" cuando todavía usamos nuestra estimación inicial.",
              en: "The \"Damage\" button turns on a heat layer showing where the quake was felt most strongly, and marks the recorded aftershocks. It starts off. The \"Felt intensity\" legend runs from Mild to Severe and states where the data came from: the USGS seismic service, or \"Preliminary data\" when we're still using our initial estimate.",
              pt: "O botão \"Danos\" liga uma camada de calor que mostra em que zona o terremoto foi sentido com mais força e marca as réplicas registradas. Vem desligada. A legenda \"Intensidade sentida\" vai de Leve a Severa e indica de onde vieram os dados: do serviço sismológico USGS, ou \"Dados preliminares\" quando ainda usamos nossa estimativa inicial.",
            },
          },
          {
            text: {
              es: "Es una capa de contexto, no un censo de daños: te ayuda a entender qué zona buscar, no cuántas casas se cayeron.",
              en: "It's a context layer, not a damage census: it helps you understand which area to search, not how many buildings fell.",
              pt: "É uma camada de contexto, não um censo de danos: ajuda você a entender em que zona procurar, não quantas casas caíram.",
            },
          },
        ],
      },
      {
        heading: { es: "7. Refugios, acopios e iniciativas: cómo ayudar", en: "7. Shelters, collection points and initiatives: how to help", pt: "7. Abrigos, pontos de coleta e iniciativas: como ajudar" },
        blocks: [
          {
            text: {
              es: "Estos lugares no tienen lista de personas: tienen necesidades. Al tocar uno verás qué recibe, qué necesita ahora mismo, su horario, quién responde y su dirección.",
              en: "These places don't have a list of people: they have needs. Tap one and you'll see what it receives, what it needs right now, its hours, who's in charge and its address.",
              pt: "Esses lugares não têm lista de pessoas: têm necessidades. Ao tocar em um você verá o que ele recebe, do que precisa agora mesmo, o horário, quem responde e o endereço.",
            },
          },
          {
            text: {
              es: "Cuando ninguno está seleccionado, abajo aparece una barra ámbar que dice cuántos centros necesitan ayuda. Al tocarla se abre la lista completa, ordenada para que los que tienen una necesidad concreta salgan de primeros. Desde ahí puedes llegar, escribir por WhatsApp o compartir esa necesidad.",
              en: "When none is selected, an amber bar at the bottom says how many centres need help. Tapping it opens the full list, sorted so the ones with a concrete need come first. From there you can get directions, message via WhatsApp, or share that need.",
              pt: "Quando nenhum está selecionado, aparece embaixo uma barra âmbar dizendo quantos centros precisam de ajuda. Ao tocá-la abre a lista completa, ordenada para que os que têm uma necessidade concreta apareçam primeiro. De lá você pode traçar a rota, escrever por WhatsApp ou compartilhar essa necessidade.",
            },
          },
          {
            label: { es: "Cómo puedes ayudar", en: "Ways to help", pt: "Como você pode ajudar" },
            text: {
              es: "Algunas iniciativas indican de qué forma se les puede ayudar: ir a ayudar en persona, donar insumos, oficios y servicios, difundir o aporte económico.",
              en: "Some initiatives state how you can help: volunteering on site, donating supplies, trades and services, spreading the word, or financial support.",
              pt: "Algumas iniciativas indicam de que forma podem ser ajudadas: ir ajudar presencialmente, doar insumos, ofícios e serviços, divulgar ou contribuir financeiramente.",
            },
          },
          {
            text: {
              es: "Buena parte de la información de refugios y acopios viene de AcopioVE (acopiove.org), y así lo indicamos en cada ficha que proviene de ahí.",
              en: "Much of the shelter and collection-point information comes from AcopioVE (acopiove.org), and we credit it on every record sourced from there.",
              pt: "Boa parte das informações de abrigos e pontos de coleta vem do AcopioVE (acopiove.org), e indicamos isso em cada ficha que vem de lá.",
            },
          },
        ],
      },
      {
        heading: { es: "8. Personas rescatadas", en: "8. Rescued people", pt: "8. Pessoas resgatadas" },
        blocks: [
          {
            text: {
              es: "Es una lista aparte, a la que se entra desde abajo. Son personas que los equipos sacaron con vida pero que todavía no sabemos a qué centro fueron trasladadas. Existe para que una familia sepa cuanto antes que su pariente está vivo, aunque falte el resto de la información.",
              en: "This is a separate list, reached from the bottom of the screen. These are people rescue teams pulled out alive but whose destination centre we don't know yet. It exists so a family can learn as early as possible that their relative is alive, even while the rest is missing.",
              pt: "É uma lista à parte, acessada pela parte de baixo da tela. São pessoas que as equipes retiraram com vida, mas de quem ainda não sabemos para qual centro foram levadas. Existe para que uma família saiba o quanto antes que seu parente está vivo, mesmo faltando o resto da informação.",
            },
          },
          {
            text: {
              es: "Por eso no tienen punto en el mapa (no sabemos dónde ubicarlas todavía) y no salen en el buscador principal. Cuando se confirma a qué centro llegaron, pasan a la lista normal y aparecen en el mapa.",
              en: "That's why they have no map pin (we don't know where to place them yet) and don't appear in the main search. Once their centre is confirmed they move to the normal list and appear on the map.",
              pt: "Por isso não têm ponto no mapa (ainda não sabemos onde colocá-las) e não aparecem na busca principal. Quando se confirma a que centro chegaram, passam para a lista normal e aparecem no mapa.",
            },
          },
        ],
      },
      {
        heading: { es: "9. Compartir", en: "9. Sharing", pt: "9. Compartilhar" },
        blocks: [
          {
            text: {
              es: "Compartir es la función que más ayuda a que alguien sea encontrado: mientras más circula una ficha, más probable es que la vea quien la reconoce.",
              en: "Sharing is the feature that most helps someone be found: the more a record circulates, the likelier it reaches someone who recognises them.",
              pt: "Compartilhar é a função que mais ajuda alguém a ser encontrado: quanto mais uma ficha circula, maior a chance de chegar a quem reconhece a pessoa.",
            },
          },
          {
            text: {
              es: "Desde el teléfono, \"Compartir\" abre directamente el menú de tu sistema y eliges la app. Desde la computadora se abre una pantalla que te muestra cómo se verá el enlace al pegarlo, con cuatro opciones: WhatsApp, Telegram, Instagram y copiar el enlace.",
              en: "On a phone, \"Share\" opens your system's share menu directly and you pick the app. On a computer it opens a screen previewing how the link will look when pasted, with four options: WhatsApp, Telegram, Instagram and copy link.",
              pt: "Pelo celular, \"Compartilhar\" abre direto o menu do seu sistema e você escolhe o app. Pelo computador abre uma tela que mostra como o link ficará ao ser colado, com quatro opções: WhatsApp, Telegram, Instagram e copiar o link.",
            },
          },
          {
            label: { es: "Instagram", en: "Instagram", pt: "Instagram" },
            text: {
              es: "Instagram no permite compartir enlaces automáticamente, así que la app te genera una imagen vertical lista para tu historia. En el teléfono se abre el menú para compartirla; en computadora se abre en otra pestaña para que la guardes. Acuérdate de agregarle el sticker de enlace.",
              en: "Instagram doesn't allow automatic link sharing, so the app generates a vertical image ready for your story. On a phone the share menu opens; on a computer it opens in another tab for you to save. Remember to add the link sticker.",
              pt: "O Instagram não permite compartilhar links automaticamente, então o app gera uma imagem vertical pronta para o seu story. No celular abre o menu para compartilhá-la; no computador abre em outra aba para você salvar. Lembre-se de adicionar o sticker de link.",
            },
          },
          {
            text: {
              es: "También puedes compartir la necesidad de un refugio o de una iniciativa, con el mismo mecanismo, desde su ficha o desde la lista de necesidades.",
              en: "You can also share a shelter's or an initiative's need, using the same mechanism, from its card or from the needs list.",
              pt: "Você também pode compartilhar a necessidade de um abrigo ou de uma iniciativa, pelo mesmo mecanismo, a partir da ficha dele ou da lista de necessidades.",
            },
          },
          {
            label: { es: "Qué se comparte y qué no", en: "What is and isn't shared", pt: "O que se compartilha e o que não" },
            text: {
              es: "El enlace muestra nombre, estatus y centro. La vista previa que se genera automáticamente nunca incluye la foto de la persona, y la imagen para historias solo muestra foto si es una persona adulta y verificada. Las fichas de personas no se indexan en Google.",
              en: "The link shows name, status and centre. The automatically generated preview never includes the person's photo, and the story image only shows a photo for a verified adult. Person records are not indexed by Google.",
              pt: "O link mostra nome, status e centro. A pré-visualização gerada automaticamente nunca inclui a foto da pessoa, e a imagem para stories só mostra foto se for uma pessoa adulta e verificada. As fichas de pessoas não são indexadas no Google.",
            },
          },
        ],
      },
      {
        heading: { es: "10. El botón \"Colaborar\": dos caminos", en: "10. The \"Collaborate\" button: two paths", pt: "10. O botão \"Colaborar\": dois caminhos" },
        blocks: [
          {
            text: {
              es: "El botón con el signo + abre dos opciones. La diferencia importa:",
              en: "The + button opens two options. The difference matters:",
              pt: "O botão com o sinal + abre duas opções. A diferença importa:",
            },
          },
          {
            label: { es: "Reportar desaparecido", en: "Report a missing person", pt: "Reportar desaparecido" },
            text: {
              es: "Es para cuando BUSCAS a alguien y no aparece en la lista. Nos dices a quién buscas (nombre, cédula, edad, última zona conocida, señas) y cómo contactarte. El equipo revisa la base de datos y te avisa si encuentra algo. Este reporte no se publica en el mapa: es una pista para nosotros, y tus datos de contacto no se muestran a nadie más.",
              en: "This is for when you are SEARCHING for someone who isn't on the list. You tell us who you're looking for (name, ID, age, last known area, identifying details) and how to reach you. The team checks the database and lets you know if anything turns up. This report is not published on the map: it's a lead for us, and your contact details are never shown to anyone else.",
              pt: "É para quando você PROCURA alguém e a pessoa não aparece na lista. Você nos diz quem procura (nome, documento, idade, última zona conhecida, sinais) e como falar com você. A equipe revisa o banco de dados e avisa se encontrar algo. Esse relato não é publicado no mapa: é uma pista para nós, e seus dados de contato não são mostrados a mais ninguém.",
            },
          },
          {
            label: { es: "Aportar datos", en: "Contribute data", pt: "Contribuir com dados" },
            text: {
              es: "Es al revés: cuando TIENES información de alguien que está en un centro. Pide nombre, edad, cédula, el centro (obligatorio), el estatus y la fecha a la que corresponde el dato, que puede no ser hoy. Si marcas que es menor de edad, la app quita la cédula y el campo de foto: los menores no llevan ni una cosa ni la otra.",
              en: "It's the reverse: when you HAVE information about someone at a centre. It asks for name, age, ID, the centre (required), the status and the date the information corresponds to, which may not be today. If you mark them as a minor, the app removes the ID and the photo field: minors carry neither.",
              pt: "É o contrário: quando você TEM informação de alguém que está em um centro. Pede nome, idade, documento, o centro (obrigatório), o status e a data a que o dado corresponde, que pode não ser hoje. Se você marcar que é menor de idade, o app retira o documento e o campo de foto: menores não levam nem uma coisa nem outra.",
            },
          },
          {
            text: {
              es: "Lo que aportas no se publica de inmediato: lo revisa el equipo junto a contactos médicos antes de que aparezca. Si lo envías sin señal, queda guardado y se manda solo cuando vuelva el internet.",
              en: "What you contribute is not published immediately: the team reviews it with medical contacts before it appears. If you submit it without signal, it's saved and sends itself once the connection returns.",
              pt: "O que você envia não é publicado de imediato: a equipe revisa junto a contatos médicos antes de aparecer. Se você enviar sem sinal, fica guardado e é enviado sozinho quando a internet voltar.",
            },
          },
        ],
      },
      {
        heading: { es: "11. Aportar a una ficha que ya existe", en: "11. Contributing to an existing record", pt: "11. Contribuir com uma ficha que já existe" },
        blocks: [
          {
            text: {
              es: "Si encuentras a alguien que ya está en la lista y puedes agregar algo, como una foto o saber dónde lo viste, usa \"Aportar foto / info\" dentro de su ficha. Sirve sobre todo para ponerle cara a un registro que solo tiene nombre, que es lo que más ayuda a que alguien lo reconozca.",
              en: "If you find someone already on the list and can add something, like a photo or where you saw them, use \"Contribute photo / info\" inside their record. It's mostly for putting a face to a record that only has a name, which is what most helps someone recognise them.",
              pt: "Se você encontrar alguém que já está na lista e puder acrescentar algo, como uma foto ou saber onde a viu, use \"Contribuir com foto / info\" dentro da ficha. Serve sobretudo para dar um rosto a um registro que só tem nome, que é o que mais ajuda alguém a reconhecê-la.",
            },
          },
          {
            text: {
              es: "Tu aporte no se publica solo: un miembro del equipo lo revisa. Mientras tanto, la foto que envías queda guardada en privado, sin que nadie pueda verla. Si la ficha es de un menor de edad, la app no acepta fotos.",
              en: "Your contribution isn't published automatically: a team member reviews it. Meanwhile the photo you send is stored privately, visible to no one. If the record belongs to a minor, the app doesn't accept photos at all.",
              pt: "Sua contribuição não é publicada sozinha: um membro da equipe revisa. Enquanto isso, a foto que você envia fica guardada de forma privada, sem que ninguém possa vê-la. Se a ficha for de um menor de idade, o app não aceita fotos.",
            },
          },
        ],
      },
      {
        heading: { es: "12. Donar", en: "12. Donate", pt: "12. Doar" },
        blocks: [
          {
            text: {
              es: "El botón del corazón, arriba, abre la lista de organizaciones que están ayudando en el terreno. Toca una para desplegar sus datos para donar (pago móvil, cuenta, etc.), con un botón para copiarlos, su red social y su enlace de donación.",
              en: "The heart button at the top opens the list of organisations helping on the ground. Tap one to expand its donation details (mobile payment, account, etc.), with a button to copy them, plus its social media and donation link.",
              pt: "O botão do coração, no topo, abre a lista de organizações que estão ajudando em campo. Toque em uma para exibir os dados para doação (pagamento móvel, conta, etc.), com um botão para copiá-los, além da rede social e do link de doação.",
            },
          },
          {
            text: {
              es: "HelpMap no recibe ni administra fondos: las donaciones van directo a cada organización. Si tú entregas comida o medicamentos verificables, puedes pedir aparecer en esa lista desde el mismo panel.",
              en: "HelpMap neither receives nor manages funds: donations go directly to each organisation. If you deliver food or verifiable medicine, you can ask to be listed from that same panel.",
              pt: "O HelpMap não recebe nem administra fundos: as doações vão direto para cada organização. Se você entrega comida ou medicamentos verificáveis, pode pedir para aparecer nessa lista pelo mesmo painel.",
            },
          },
        ],
      },
      {
        heading: { es: "13. Sumarte al equipo o escribirnos", en: "13. Joining the team or writing to us", pt: "13. Entrar na equipe ou falar conosco" },
        blocks: [
          {
            text: {
              es: "El botón de las manos abre \"Súmate para ayudar\". Buscamos médicos, enfermeros, personal de salud y rescatistas con acceso a información de primera mano. Puedes registrarte ahí mismo: creas tu cuenta con tu correo y tu contraseña, y queda inactiva hasta que un administrador apruebe tu solicitud. Verificamos a cada persona antes de habilitarla, porque de eso depende que los datos sean confiables.",
              en: "The hands button opens \"Join us\". We're looking for doctors, nurses, health workers and rescuers with first-hand access to information. You can sign up right there: you create your account with your email and password, and it stays inactive until an administrator approves your request. We vet every person before enabling them, because the reliability of the data depends on it.",
              pt: "O botão das mãos abre \"Junte-se para ajudar\". Procuramos médicos, enfermeiros, profissionais de saúde e socorristas com acesso a informação de primeira mão. Você pode se cadastrar ali mesmo: cria sua conta com seu e-mail e sua senha, e ela fica inativa até que um administrador aprove sua solicitação. Verificamos cada pessoa antes de habilitá-la, porque disso depende a confiabilidade dos dados.",
            },
          },
          {
            text: {
              es: "El botón del sobre abre \"Escríbenos\", para cualquier otro mensaje. Puedes adjuntar hasta cuatro imágenes, por ejemplo la foto de una lista.",
              en: "The envelope button opens \"Write to us\", for any other message. You can attach up to four images, for example a photo of a list.",
              pt: "O botão do envelope abre \"Escreva para nós\", para qualquer outra mensagem. Você pode anexar até quatro imagens, por exemplo a foto de uma lista.",
            },
          },
        ],
      },
      {
        heading: { es: "14. Con mala señal o sin internet", en: "14. On a bad connection or offline", pt: "14. Com sinal ruim ou sem internet" },
        blocks: [
          {
            text: {
              es: "La app está hecha para conexiones malas. Guarda lo último que cargó, así que si abres y te quedas sin señal, sigue mostrándote esa información con un aviso ámbar que dice \"Datos posiblemente desactualizados (sin conexión)\". Cuando vuelve la señal se actualiza sola y el aviso desaparece.",
              en: "The app is built for poor connections. It saves what it last loaded, so if you lose signal it keeps showing that information with an amber notice reading \"Data may be out of date (offline)\". When the signal returns it updates itself and the notice disappears.",
              pt: "O app foi feito para conexões ruins. Ele guarda o último conteúdo carregado, então se você abrir e ficar sem sinal, continua mostrando essa informação com um aviso âmbar que diz \"Dados possivelmente desatualizados (sem conexão)\". Quando o sinal volta, ele se atualiza sozinho e o aviso desaparece.",
            },
          },
          {
            bullets: [
              { es: "Los pedazos de mapa por los que ya pasaste también quedan guardados, así que el mapa sigue dibujándose sin señal.", en: "The map areas you already panned over are saved too, so the map still renders without signal.", pt: "Os pedaços de mapa por onde você já passou também ficam guardados, então o mapa continua sendo desenhado sem sinal." },
              { es: "Lo que envías sin conexión queda en cola y se manda solo al volver el internet.", en: "Anything you submit offline is queued and sends itself once the connection returns.", pt: "O que você envia sem conexão fica na fila e é enviado sozinho quando a internet volta." },
              { es: "Todo esto necesita que hayas abierto la app al menos una vez con internet. La primera visita sí requiere conexión.", en: "All of this requires having opened the app at least once online. The very first visit does need a connection.", pt: "Tudo isso exige que você tenha aberto o app pelo menos uma vez com internet. A primeira visita realmente precisa de conexão." },
            ],
          },
          {
            label: { es: "Instalarla en el teléfono", en: "Installing it on your phone", pt: "Instalar no celular" },
            text: {
              es: "Puedes ponerla como una app en tu pantalla de inicio, lo que la hace abrir más rápido. En Android (Chrome): menú → \"Agregar a pantalla de inicio\". En iPhone (Safari): Compartir → \"Agregar a inicio\".",
              en: "You can add it to your home screen like an app, which makes it open faster. On Android (Chrome): menu → \"Add to Home screen\". On iPhone (Safari): Share → \"Add to Home Screen\".",
              pt: "Você pode colocá-lo como um app na sua tela inicial, o que faz abrir mais rápido. No Android (Chrome): menu → \"Adicionar à tela inicial\". No iPhone (Safari): Compartilhar → \"Adicionar à Tela de Início\".",
            },
          },
        ],
      },
      {
        heading: { es: "15. Idioma", en: "15. Language", pt: "15. Idioma" },
        blocks: [
          {
            text: {
              es: "Arriba a la derecha puedes cambiar entre español, inglés y portugués. Ten en cuenta que la app vuelve al español cada vez que la recargas: si la usas en otro idioma, tendrás que elegirlo de nuevo.",
              en: "At the top right you can switch between Spanish, English and Portuguese. Note that the app returns to Spanish every time you reload it: if you use another language you'll need to pick it again.",
              pt: "No canto superior direito você pode alternar entre espanhol, inglês e português. Atenção: o app volta ao espanhol toda vez que você o recarrega. Se você o usa em outro idioma, terá de escolhê-lo de novo.",
            },
          },
        ],
      },
      {
        heading: { es: "16. Qué protegemos", en: "16. What we protect", pt: "16. O que protegemos" },
        blocks: [
          {
            bullets: [
              { es: "De los menores de edad nunca se muestra la cédula ni la foto, en ninguna parte: ni en la lista, ni en la ficha, ni en lo que compartes.", en: "For minors we never show the ID or the photo anywhere: not in the list, the record, or anything you share.", pt: "De menores de idade nunca se mostra o documento nem a foto, em lugar nenhum: nem na lista, nem na ficha, nem no que você compartilha." },
              { es: "Las cédulas se muestran tapadas, dejando solo los últimos dígitos.", en: "ID numbers are shown masked, leaving only the last digits.", pt: "Os documentos aparecem ocultos, deixando visíveis só os últimos dígitos." },
              { es: "Nunca publicamos dónde vive una persona ni en qué servicio médico está. Esos datos existen, pero son solo para el equipo de verificación.", en: "We never publish where a person lives or which medical ward they're in. That data exists, but only for the verification team.", pt: "Nunca publicamos onde uma pessoa mora nem em que serviço médico está. Esses dados existem, mas são apenas para a equipe de verificação." },
              { es: "Las fichas de personas no se indexan en buscadores.", en: "Person records are not indexed by search engines.", pt: "As fichas de pessoas não são indexadas em buscadores." },
              { es: "No registramos a quién buscas. Lo que escribes en el buscador no sale de tu teléfono.", en: "We don't record who you search for. What you type in the search bar never leaves your phone.", pt: "Não registramos quem você procura. O que você escreve na busca não sai do seu celular." },
            ],
          },
          {
            text: {
              es: "Si quieres el detalle completo, está en la sección de Privacidad y manejo de datos.",
              en: "For the full detail, see the Privacy and data handling section.",
              pt: "Se quiser o detalhe completo, ele está na seção de Privacidade e tratamento de dados.",
            },
          },
        ],
      },
      {
        heading: { es: "17. Si algo no funciona", en: "17. If something isn't working", pt: "17. Se algo não funcionar" },
        blocks: [
          {
            label: { es: "El mapa está vacío o faltan registros", en: "The map is empty or records are missing", pt: "O mapa está vazio ou faltam registros" },
            text: {
              es: "Si ves un aviso rojo de mantenimiento arriba, estamos re-verificando los datos y algunos registros no aparecen temporalmente. No significa que se hayan perdido. Vuelve a intentar en un rato.",
              en: "If you see a red maintenance notice at the top, we're re-verifying the data and some records are temporarily hidden. It doesn't mean they were lost. Try again shortly.",
              pt: "Se você vir um aviso vermelho de manutenção no topo, estamos reverificando os dados e alguns registros ficam temporariamente fora do ar. Isso não significa que foram perdidos. Tente de novo daqui a pouco.",
            },
          },
          {
            label: { es: "No consigo a la persona", en: "I can't find the person", pt: "Não encontro a pessoa" },
            text: {
              es: "Revisa que no tengas filtros activos que la estén escondiendo: quita el estado, el centro y los botones de tipo, y busca solo por el apellido. Si sigue sin aparecer, repórtala como desaparecida.",
              en: "Check you don't have active filters hiding them: clear the state, the centre and the type buttons, and search by surname alone. If they still don't appear, report them as missing.",
              pt: "Verifique se não há filtros ativos escondendo-a: tire o estado, o centro e os botões de tipo, e busque só pelo sobrenome. Se mesmo assim não aparecer, registre-a como desaparecida.",
            },
          },
          {
            label: { es: "El botón de ubicación no hace nada", en: "The location button does nothing", pt: "O botão de localização não faz nada" },
            text: {
              es: "Tu navegador tiene bloqueado el permiso de ubicación. Actívalo en la configuración del navegador para ese sitio.",
              en: "Your browser has the location permission blocked. Enable it in the browser settings for this site.",
              pt: "Seu navegador está com a permissão de localização bloqueada. Ative-a nas configurações do navegador para este site.",
            },
          },
          {
            label: { es: "No puedo subir una foto", en: "I can't upload a photo", pt: "Não consigo enviar uma foto" },
            text: {
              es: "Prueba con otra imagen. Si la ficha es de un menor de edad, la app no acepta fotos y eso es intencional.",
              en: "Try another image. If the record belongs to a minor, the app doesn't accept photos and that is intentional.",
              pt: "Tente outra imagem. Se a ficha for de um menor de idade, o app não aceita fotos, e isso é intencional.",
            },
          },
          {
            text: {
              es: "Puedes volver a ver el recorrido de bienvenida cuando quieras con el botón \"?\" de arriba.",
              en: "You can replay the welcome tour any time with the \"?\" button at the top.",
              pt: "Você pode rever o tour de boas-vindas quando quiser com o botão \"?\" lá em cima.",
            },
          },
        ],
      },
    ],
  },

  // ------------------------------------------------- Privacidad y manejo de datos
  {
    slug: "privacidad",
    title: { es: "Privacidad y manejo de datos", en: "Privacy & data handling", pt: "Privacidade e tratamento de dados" },
    intro: {
      es: "Esta es una base de datos de personas identificadas durante una catástrofe. Ayuda a reunir familias, y por eso la manejamos con reglas estrictas, varias enforzadas a nivel de base de datos.",
      en: "This is a database of identified people during a disaster. It helps reunite families, so we handle it with strict rules, several enforced at the database layer.",
      pt: "Este é um banco de dados de pessoas identificadas durante uma catástrofe. Ele ajuda a reunir famílias e, por isso, o tratamos com regras estritas, várias delas aplicadas no próprio banco de dados.",
    },
    sections: [
      {
        heading: { es: "Qué mostramos", en: "What we show", pt: "O que mostramos" },
        blocks: [
          {
            text: {
              es: "Solo lo necesario para reunir: apellidos, nombres, cédula (adultos), edad, sexo, ubicación, estatus y la insignia de verificado. La foto solo aparece en adultos verificados.",
              en: "Only what's needed to reunite: surnames, names, ID (adults), age, sex, location, status and the verified badge. A photo only appears for verified adults.",
              pt: "Apenas o necessário para reunir: sobrenomes, nomes, documento (adultos), idade, sexo, localização, status e o selo de verificado. A foto só aparece em adultos verificados.",
            },
          },
        ],
      },
      {
        heading: { es: "Qué nunca mostramos", en: "What we never show", pt: "O que nunca mostramos" },
        blocks: [
          {
            bullets: [
              { es: "El barrio o sector de origen (procedencia). Es solo de uso administrativo.", en: "The home neighbourhood/area of origin. Admin-use only.", pt: "O bairro ou setor de origem (procedência). É apenas de uso administrativo." },
              { es: "El servicio médico o sala. También solo administrativo.", en: "The medical service or ward. Also admin-only.", pt: "O serviço médico ou a ala. Também apenas administrativo." },
            ],
          },
        ],
      },
      {
        heading: { es: "Protección reforzada de menores", en: "Reinforced protection of minors", pt: "Proteção reforçada de menores" },
        blocks: [
          {
            text: {
              es: "Los menores de edad nunca llevan foto ni cédula: en su lugar se muestra \"MENOR\" y un avatar neutro. Está protegido en varias capas del sistema, así que no depende de quien cargue el dato.",
              en: "Minors never carry a photo or ID: instead we show \"MENOR\" and a neutral avatar. It's protected across several layers of the system, so it doesn't depend on who enters the data.",
              pt: "Menores de idade nunca levam foto nem documento: em vez disso mostramos \"MENOR\" e um avatar neutro. Isso está protegido em várias camadas do sistema, então não depende de quem insere o dado.",
            },
          },
        ],
      },
      {
        heading: { es: "Personas fallecidas", en: "Deceased persons", pt: "Pessoas falecidas" },
        blocks: [
          {
            text: {
              es: "El estatus de fallecido es sensible: solo se publica una vez verificado y se trata con respeto, sin estilos alarmistas y sin convertirse en un conteo de víctimas.",
              en: "Deceased status is sensitive: it's only published once verified and handled respectfully, without alarmist styling and without becoming a casualty count.",
              pt: "O status de falecido é sensível: só é publicado depois de verificado e é tratado com respeito, sem estilos alarmistas e sem virar uma contagem de vítimas.",
            },
          },
        ],
      },
      {
        heading: { es: "Cómo verificamos", en: "How we verify", pt: "Como verificamos" },
        blocks: [
          {
            text: {
              es: "Cada dato se confirma en campo con contactos en centros de salud. El flujo es: recepción → limpieza y dedup → verificación humana → publicación. Nada enviado por el público llega directo al mapa.",
              en: "Each record is confirmed in the field with contacts at health centres. The flow is: intake → cleanup and dedup → human verification → publishing. Nothing submitted by the public reaches the map directly.",
              pt: "Cada dado é confirmado em campo com contatos em centros de saúde. O fluxo é: recepção → limpeza e deduplicação → verificação humana → publicação. Nada enviado pelo público chega direto ao mapa.",
            },
          },
        ],
      },
      {
        heading: { es: "Sin rastreo", en: "No tracking", pt: "Sem rastreamento" },
        blocks: [
          {
            text: {
              es: "No rastreamos quién busca a quién: las búsquedas son privadas. Es una iniciativa sin fines de lucro: no cobramos, no mostramos publicidad y no vendemos datos.",
              en: "We don't track who searches for whom: searches are private. It's a non-profit initiative: we don't charge, show ads or sell data.",
              pt: "Não rastreamos quem procura quem: as buscas são privadas. É uma iniciativa sem fins lucrativos: não cobramos, não exibimos publicidade e não vendemos dados.",
            },
          },
        ],
      },
      {
        heading: { es: "Puedes comprobarlo: el código es abierto", en: "You can check it: the code is open", pt: "Você pode conferir: o código é aberto" },
        blocks: [
          {
            text: {
              es: "Nada de esto tienes que creerlo por nuestra palabra. El código de HelpMap es público y está bajo licencia MIT, así que cualquiera puede revisar cómo se guardan los datos, qué se muestra y qué nunca sale al público.",
              en: "You don't have to take our word for any of this. HelpMap's code is public and released under the MIT licence, so anyone can review how data is stored, what is displayed and what never reaches the public.",
              pt: "Nada disso você precisa acreditar só na nossa palavra. O código do HelpMap é público e está sob licença MIT, então qualquer pessoa pode revisar como os dados são guardados, o que é exibido e o que nunca chega ao público.",
            },
          },
          {
            link: {
              href: "https://github.com/GiorgyArmani/helpmap-venezuela",
              label: { es: "Ver el código en GitHub", en: "View the code on GitHub", pt: "Ver o código no GitHub" },
            },
          },
        ],
      },
      {
        heading: { es: "La versión completa", en: "The full version", pt: "A versão completa" },
        blocks: [
          {
            text: {
              es: "Esta página es el resumen en lenguaje llano. La política de privacidad completa detalla quién es responsable, la base legal de cada tratamiento, con qué proveedores trabajamos, cuánto tiempo conservamos los datos y cómo pedir que corrijamos o retiremos un registro.",
              en: "This page is the plain-language summary. The full privacy policy details who is responsible, the legal basis for each processing activity, which providers we work with, how long we keep data, and how to ask us to correct or take down a record.",
              pt: "Esta página é o resumo em linguagem simples. A política de privacidade completa detalha quem é o responsável, a base legal de cada tratamento, com quais provedores trabalhamos, por quanto tempo guardamos os dados e como pedir que corrijamos ou retiremos um registro.",
            },
          },
          {
            links: [
              { href: "/docs/politica-privacidad", label: { es: "Política de privacidad completa", en: "Full privacy policy", pt: "Política de privacidade completa" } },
              { href: "/docs/terminos", label: { es: "Términos de uso", en: "Terms of use", pt: "Termos de uso" } },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------- Política de privacidad (formal)
  // The FORMAL policy. `privacidad` above stays as the plain-language summary a
  // frightened family can read in 30 seconds; this is the layered, complete notice
  // (controller, lawful basis, processors, retention, subject rights) that a
  // regulator, funder or DPG reviewer needs. Keep the two consistent: if a rule
  // changes here, change it there too.
  {
    slug: "politica-privacidad",
    title: { es: "Política de privacidad", en: "Privacy policy", pt: "Política de privacidade" },
    intro: {
      es: "HelpMap trata datos de personas identificadas durante una emergencia, incluidos menores de edad y personas fallecidas. Esta política explica qué datos tratamos, con qué fundamento, con quién los compartimos, cuánto los conservamos y cómo ejercer tus derechos. Última actualización: agosto de 2026.",
      en: "HelpMap processes data about identified people during an emergency, including minors and deceased persons. This policy explains what data we process, on what basis, who we share it with, how long we keep it and how to exercise your rights. Last updated: August 2026.",
      pt: "O HelpMap trata dados de pessoas identificadas durante uma emergência, incluindo menores de idade e pessoas falecidas. Esta política explica quais dados tratamos, com que fundamento, com quem os compartilhamos, por quanto tempo os guardamos e como exercer seus direitos. Última atualização: agosto de 2026.",
    },
    sections: [
      {
        heading: { es: "1. Quién es responsable", en: "1. Who is responsible", pt: "1. Quem é o responsável" },
        blocks: [
          {
            text: {
              es: "HelpMap Venezuela es una iniciativa ciudadana sin fines de lucro desarrollada por el colectivo de voluntarios Tropical Sadness x Imágenes Nacionales, con base en Mérida, Venezuela. Actualmente operamos como colectivo de voluntarios; la constitución de una entidad jurídica formal está en curso.",
              en: "HelpMap Venezuela is a non-profit citizen initiative built by the volunteer collective Tropical Sadness x Imágenes Nacionales, based in Mérida, Venezuela. We currently operate as a volunteer collective; the constitution of a formal legal entity is under way.",
              pt: "O HelpMap Venezuela é uma iniciativa cidadã sem fins lucrativos desenvolvida pelo coletivo de voluntários Tropical Sadness x Imágenes Nacionales, com base em Mérida, Venezuela. Atualmente operamos como coletivo de voluntários; a constituição de uma entidade jurídica formal está em andamento.",
            },
          },
          {
            bullets: [
              { es: "Responsable de protección de datos: Jorge Márquez (líder técnico).", en: "Data protection contact: Jorge Márquez (technical lead).", pt: "Responsável pela proteção de dados: Jorge Márquez (líder técnico)." },
              { es: "Contacto: info@helpmapvzla.net", en: "Contact: info@helpmapvzla.net", pt: "Contato: info@helpmapvzla.net" },
              { es: "Sitio: www.helpmapvzla.net", en: "Site: www.helpmapvzla.net", pt: "Site: www.helpmapvzla.net" },
            ],
          },
        ],
      },
      {
        heading: { es: "2. Qué datos tratamos y para qué", en: "2. What data we process and why", pt: "2. Quais dados tratamos e para quê" },
        blocks: [
          {
            label: { es: "a) Personas localizadas en centros de salud, refugios o rescatadas", en: "a) People located at health centres, shelters, or rescued", pt: "a) Pessoas localizadas em centros de saúde, abrigos ou resgatadas" },
            text: {
              es: "Publicamos apellidos, nombres, cédula (solo personas adultas), edad, sexo, ubicación, estatus y, únicamente en personas adultas con registro verificado, una fotografía. La finalidad es una sola: que una familia pueda encontrar a un familiar durante una emergencia.",
              en: "We publish surnames, names, national ID (adults only), age, sex, location, status and, only for adults with a verified record, a photograph. There is one purpose: enabling a family to find a relative during an emergency.",
              pt: "Publicamos sobrenomes, nomes, documento (apenas pessoas adultas), idade, sexo, localização, status e, unicamente em pessoas adultas com registro verificado, uma fotografia. A finalidade é uma só: que uma família possa encontrar um familiar durante uma emergência.",
            },
          },
          {
            text: {
              es: "Estos datos no los recoge la persona titular: nos llegan agregados desde centros de salud, personal médico y voluntarios en campo, y desde listados oficiales. Lo decimos con claridad porque es un hecho relevante: la persona listada normalmente no ha podido darnos su consentimiento, muchas veces porque está hospitalizada, incomunicada o es menor de edad. Por eso el tratamiento se limita al mínimo necesario para reunir familias y por eso cualquier persona puede pedir que retiremos su ficha (sección 8).",
              en: "This data does not come from the data subject: it reaches us aggregated from health centres, medical staff and field volunteers, and from official lists. We say this plainly because it is materially relevant: the listed person has usually not been able to give us consent, often because they are hospitalised, unreachable or a minor. That is why processing is limited to the minimum needed to reunite families, and why anyone can ask us to take their record down (section 8).",
              pt: "Estes dados não são coletados junto à pessoa titular: chegam até nós agregados a partir de centros de saúde, equipe médica e voluntários em campo, e de listas oficiais. Dizemos isso com clareza porque é um fato relevante: a pessoa listada normalmente não pôde nos dar seu consentimento, muitas vezes porque está hospitalizada, incomunicável ou é menor de idade. Por isso o tratamento se limita ao mínimo necessário para reunir famílias e por isso qualquer pessoa pode pedir que retiremos sua ficha (seção 8).",
            },
          },
          {
            label: { es: "b) Personas que nos escriben o colaboran", en: "b) People who write to us or contribute", pt: "b) Pessoas que nos escrevem ou colaboram" },
            text: {
              es: "Si reportas a una persona desaparecida, aportas datos o una foto sobre un registro, te postulas como voluntario o nos escribes, tratamos lo que nos envías: nombre, correo, teléfono, el texto de tu mensaje y las imágenes que adjuntes. La finalidad es atender esa solicitud concreta. En este caso sí hay consentimiento: nos lo das al enviar el formulario, después de leer el aviso que aparece en él.",
              en: "If you report a missing person, contribute data or a photo about a record, apply as a volunteer or write to us, we process what you send: name, email, phone, the text of your message and any images you attach. The purpose is to handle that specific request. Here there is consent: you give it by submitting the form, after reading the notice shown on it.",
              pt: "Se você reporta uma pessoa desaparecida, contribui com dados ou uma foto sobre um registro, se candidata como voluntário ou nos escreve, tratamos o que você envia: nome, e-mail, telefone, o texto da sua mensagem e as imagens que anexar. A finalidade é atender essa solicitação concreta. Neste caso há consentimento: você o dá ao enviar o formulário, depois de ler o aviso que aparece nele.",
            },
          },
          {
            text: {
              es: "Nada de lo que envía el público se publica de forma automática. Todo pasa por un proceso de limpieza, deduplicación y verificación humana antes de llegar al mapa; un aporte con fotografía requiere además una confirmación explícita de una persona del equipo.",
              en: "Nothing submitted by the public is published automatically. Everything goes through cleanup, deduplication and human verification before reaching the map; a contribution with a photograph additionally requires explicit confirmation by a member of the team.",
              pt: "Nada do que o público envia é publicado automaticamente. Tudo passa por um processo de limpeza, deduplicação e verificação humana antes de chegar ao mapa; uma contribuição com fotografia exige ainda uma confirmação explícita de alguém da equipe.",
            },
          },
        ],
      },
      {
        heading: { es: "3. Base legal del tratamiento", en: "3. Legal basis for processing", pt: "3. Base legal do tratamento" },
        blocks: [
          {
            text: {
              es: "En Venezuela, el marco es constitucional: el artículo 60 protege la vida privada y la confidencialidad de los datos, y el artículo 28 reconoce el derecho de toda persona a acceder a los datos que existan sobre ella y a solicitar su rectificación o supresión. Para menores de edad se aplica además la LOPNNA.",
              en: "In Venezuela the framework is constitutional: article 60 protects private life and the confidentiality of data, and article 28 recognises everyone's right to access data held about them and to request its rectification or deletion. For minors, the LOPNNA additionally applies.",
              pt: "Na Venezuela, o marco é constitucional: o artigo 60 protege a vida privada e a confidencialidade dos dados, e o artigo 28 reconhece o direito de toda pessoa de acessar os dados que existam sobre ela e de solicitar sua retificação ou supressão. Para menores de idade aplica-se ainda a LOPNNA.",
            },
          },
          {
            text: {
              es: "La plataforma está diseñada además conforme a los principios del Reglamento General de Protección de Datos europeo (RGPD), como estándar de referencia y porque HelpMap está pensada para replicarse en otros países. Bajo ese marco, las bases aplicables son:",
              en: "The platform is additionally designed in line with the principles of the European General Data Protection Regulation (GDPR), as a reference standard and because HelpMap is designed to be replicated in other countries. Under that framework the applicable bases are:",
              pt: "A plataforma também é desenhada conforme os princípios do Regulamento Geral de Proteção de Dados europeu (RGPD), como padrão de referência e porque o HelpMap foi pensado para ser replicado em outros países. Sob esse marco, as bases aplicáveis são:",
            },
          },
          {
            bullets: [
              { es: "Interés vital de la persona titular y de terceros (art. 6.1.d) para los datos de localización de personas durante la emergencia.", en: "Vital interests of the data subject and of others (art. 6(1)(d)) for the location data of people during the emergency.", pt: "Interesse vital da pessoa titular e de terceiros (art. 6.1.d) para os dados de localização de pessoas durante a emergência." },
              { es: "Para datos de salud y otras categorías especiales: interés vital cuando la persona no está en condiciones de consentir (art. 9.2.c) e interés público esencial en el contexto de una catástrofe (art. 9.2.g).", en: "For health data and other special categories: vital interests where the person is incapable of giving consent (art. 9(2)(c)) and substantial public interest in a disaster context (art. 9(2)(g)).", pt: "Para dados de saúde e outras categorias especiais: interesse vital quando a pessoa não está em condições de consentir (art. 9.2.c) e interesse público essencial no contexto de uma catástrofe (art. 9.2.g)." },
              { es: "Consentimiento (art. 6.1.a) para quienes nos escriben, reportan, aportan o se postulan como voluntarios.", en: "Consent (art. 6(1)(a)) for those who write to us, report, contribute or apply as volunteers.", pt: "Consentimento (art. 6.1.a) para quem nos escreve, reporta, contribui ou se candidata como voluntário." },
            ],
          },
          {
            text: {
              es: "No somos una entidad establecida en la Unión Europea y no hemos designado delegado de protección de datos ni representante del artículo 27: declaramos alineación con estos principios, no una certificación de cumplimiento.",
              en: "We are not established in the European Union and have not appointed a data protection officer or an article 27 representative: we state alignment with these principles, not certified compliance.",
              pt: "Não somos uma entidade estabelecida na União Europeia e não designamos encarregado de proteção de dados nem representante do artigo 27: declaramos alinhamento com esses princípios, não uma certificação de conformidade.",
            },
          },
        ],
      },
      {
        heading: { es: "4. Qué no publicamos nunca", en: "4. What we never publish", pt: "4. O que nunca publicamos" },
        blocks: [
          {
            text: {
              es: "Estas reglas no dependen de la buena voluntad de quien carga un dato: están impuestas en la propia base de datos, de modo que la aplicación pública no tiene forma técnica de mostrarlas aunque alguien lo intentara.",
              en: "These rules do not depend on the good will of whoever enters a record: they are enforced in the database itself, so the public application has no technical way of displaying them even if someone tried.",
              pt: "Estas regras não dependem da boa vontade de quem insere um dado: estão impostas no próprio banco de dados, de modo que o aplicativo público não tem forma técnica de exibi-las mesmo que alguém tentasse.",
            },
          },
          {
            bullets: [
              { es: "El barrio o sector de procedencia de la persona. Origen más nombre más fotografía es un vector de riesgo directo.", en: "The person's home neighbourhood or area of origin. Home origin plus name plus photograph is a direct risk vector.", pt: "O bairro ou setor de procedência da pessoa. Origem mais nome mais fotografia é um vetor de risco direto." },
              { es: "El servicio médico o sala en que se encuentra.", en: "The medical service or ward the person is in.", pt: "O serviço médico ou ala em que a pessoa se encontra." },
              { es: "La cédula y la fotografía de menores de edad: nunca, en ninguna circunstancia.", en: "The national ID and the photograph of minors: never, under any circumstance.", pt: "O documento e a fotografia de menores de idade: nunca, em nenhuma circunstância." },
              { es: "La fotografía de cualquier registro que no esté verificado.", en: "The photograph of any record that is not verified.", pt: "A fotografia de qualquer registro que não esteja verificado." },
              { es: "El estatus de fallecido antes de estar verificado, y nunca presentado como un conteo de víctimas.", en: "Deceased status before it is verified, and never presented as a casualty count.", pt: "O status de falecido antes de estar verificado, e nunca apresentado como uma contagem de vítimas." },
            ],
          },
          {
            text: {
              es: "El código de la aplicación es abierto y está bajo licencia MIT: puedes revisar en el repositorio cómo se filtran los datos antes de mostrarlos, en lugar de creernos. La configuración de la base de datos que impone estas reglas la publicamos bajo pedido, y estamos trabajando en incorporarla también al repositorio.",
              en: "The application code is open and MIT-licensed: you can review in the repository how data is filtered before being displayed, instead of taking our word for it. The database configuration that enforces these rules is available on request, and we are working on adding it to the repository too.",
              pt: "O código do aplicativo é aberto e está sob licença MIT: você pode revisar no repositório como os dados são filtrados antes de serem exibidos, em vez de acreditar em nós. A configuração do banco de dados que impõe estas regras publicamos sob pedido, e estamos trabalhando para incorporá-la também ao repositório.",
            },
          },
          {
            link: {
              href: "https://github.com/GiorgyArmani/helpmap-venezuela",
              label: { es: "Auditar el código en GitHub", en: "Audit the code on GitHub", pt: "Auditar o código no GitHub" },
            },
          },
        ],
      },
      {
        heading: { es: "5. Minimización y privacidad por diseño", en: "5. Minimisation and privacy by design", pt: "5. Minimização e privacidade por padrão" },
        blocks: [
          {
            bullets: [
              { es: "La aplicación pública no lee la tabla de personas: lee una vista filtrada que ya excluye los campos sensibles.", en: "The public application does not read the people table: it reads a filtered view that already excludes the sensitive fields.", pt: "O aplicativo público não lê a tabela de pessoas: lê uma visão filtrada que já exclui os campos sensíveis." },
              { es: "La protección de menores se vuelve a aplicar en cada punto por el que entra un dato, no solo en la base.", en: "Minor protection is re-applied at every point where data enters, not only in the database.", pt: "A proteção de menores é reaplicada em cada ponto por onde entra um dado, não apenas no banco." },
              { es: "La API pública de lectura excluye las fotografías por defecto: un listado masivo de rostros es un riesgo de reidentificación distinto al de consultar una ficha.", en: "The public read API excludes photographs by default: a bulk feed of faces is a re-identification risk of a different order than looking up one record.", pt: "A API pública de leitura exclui as fotografias por padrão: uma listagem massiva de rostos é um risco de reidentificação diferente de consultar uma ficha." },
              { es: "Las búsquedas ocurren en tu dispositivo y no quedan registradas: no sabemos ni guardamos quién busca a quién.", en: "Searches happen on your device and are not logged: we neither know nor store who searches for whom.", pt: "As buscas acontecem no seu dispositivo e não ficam registradas: não sabemos nem guardamos quem procura quem." },
            ],
          },
        ],
      },
      {
        heading: { es: "6. Proveedores y terceros", en: "6. Providers and third parties", pt: "6. Provedores e terceiros" },
        blocks: [
          {
            text: {
              es: "No vendemos datos, no los cedemos con fines comerciales y no hacemos publicidad. Para operar la plataforma usamos estos proveedores, que tratan datos por cuenta nuestra:",
              en: "We do not sell data, do not transfer it for commercial purposes and do not run advertising. To operate the platform we use these providers, which process data on our behalf:",
              pt: "Não vendemos dados, não os cedemos com fins comerciais e não fazemos publicidade. Para operar a plataforma usamos estes provedores, que tratam dados por nossa conta:",
            },
          },
          {
            bullets: [
              { es: "Supabase: base de datos y almacenamiento de imágenes.", en: "Supabase: database and image storage.", pt: "Supabase: banco de dados e armazenamento de imagens." },
              { es: "Vercel: alojamiento de la aplicación y analítica web sin cookies.", en: "Vercel: application hosting and cookieless web analytics.", pt: "Vercel: hospedagem do aplicativo e analítica web sem cookies." },
              { es: "Google Sheets y n8n: recepción, limpieza y deduplicación de los datos antes de su verificación.", en: "Google Sheets and n8n: intake, cleanup and deduplication of data before verification.", pt: "Google Sheets e n8n: recepção, limpeza e deduplicação dos dados antes da verificação." },
              { es: "Telegram: canal de recepción de listados desde el terreno.", en: "Telegram: intake channel for lists from the field.", pt: "Telegram: canal de recepção de listas do terreno." },
              { es: "Servidor de correo propio en mail.helpmapvzla.net: envío de correos del equipo.", en: "Our own mail server at mail.helpmapvzla.net: team email delivery.", pt: "Servidor de e-mail próprio em mail.helpmapvzla.net: envio de e-mails da equipe." },
              { es: "OpenStreetMap y Nominatim: mapas base y geolocalización de direcciones. Al cargar el mapa, tu navegador solicita las imágenes directamente a sus servidores.", en: "OpenStreetMap and Nominatim: base maps and address geocoding. When the map loads, your browser requests the tiles directly from their servers.", pt: "OpenStreetMap e Nominatim: mapas base e geolocalização de endereços. Ao carregar o mapa, seu navegador solicita as imagens diretamente aos servidores deles." },
              { es: "USGS: datos sísmicos públicos de la capa de daños. No enviamos datos personales.", en: "USGS: public seismic data for the damage layer. We send no personal data.", pt: "USGS: dados sísmicos públicos da camada de danos. Não enviamos dados pessoais." },
              { es: "AcopioVE: intercambio de información sobre refugios y puntos de acopio, bajo licencia CC BY 4.0. Son datos de lugares, no de personas.", en: "AcopioVE: exchange of information about shelters and donation points, under a CC BY 4.0 licence. This is data about places, not people.", pt: "AcopioVE: troca de informação sobre abrigos e pontos de coleta, sob licença CC BY 4.0. São dados de lugares, não de pessoas." },
            ],
          },
          {
            text: {
              es: "Estos proveedores operan servidores fuera de Venezuela, por lo que hay transferencia internacional de datos. Los datos de personas localizadas son, además, públicos por diseño: el mapa existe para que cualquiera pueda consultarlo.",
              en: "These providers operate servers outside Venezuela, so there is an international transfer of data. The data about located people is, moreover, public by design: the map exists so that anyone can consult it.",
              pt: "Esses provedores operam servidores fora da Venezuela, portanto há transferência internacional de dados. Os dados de pessoas localizadas são, além disso, públicos por design: o mapa existe para que qualquer pessoa possa consultá-lo.",
            },
          },
        ],
      },
      {
        heading: { es: "7. Analítica y rastreo", en: "7. Analytics and tracking", pt: "7. Analítica e rastreamento" },
        blocks: [
          {
            text: {
              es: "Usamos Vercel Web Analytics, que no instala cookies ni recoge datos personales, solo cifras agregadas de uso. Además, antes de que cualquier evento salga de tu dispositivo, la aplicación borra el identificador de la ficha en las direcciones del tipo /p/<id>: sabemos cuántas fichas se consultaron, nunca cuáles. No usamos publicidad ni rastreadores de terceros.",
              en: "We use Vercel Web Analytics, which sets no cookies and collects no personal data, only aggregate usage figures. In addition, before any event leaves your device, the application strips the record identifier from URLs of the form /p/<id>: we know how many records were viewed, never which ones. We use no advertising or third-party trackers.",
              pt: "Usamos o Vercel Web Analytics, que não instala cookies nem coleta dados pessoais, apenas números agregados de uso. Além disso, antes de qualquer evento sair do seu dispositivo, o aplicativo apaga o identificador da ficha nos endereços do tipo /p/<id>: sabemos quantas fichas foram consultadas, nunca quais. Não usamos publicidade nem rastreadores de terceiros.",
            },
          },
        ],
      },
      {
        heading: { es: "8. Tus derechos y cómo ejercerlos", en: "8. Your rights and how to exercise them", pt: "8. Seus direitos e como exercê-los" },
        blocks: [
          {
            text: {
              es: "Puedes pedirnos acceder a los datos que tengamos sobre ti, corregirlos, retirarlos del mapa u oponerte a su publicación. Escríbenos a info@helpmapvzla.net indicando el nombre que aparece publicado y qué necesitas. La solicitud más frecuente, «quiero que borren a mi familiar del mapa», la atendemos sin pedir explicaciones ni justificación.",
              en: "You can ask us to access the data we hold about you, correct it, remove it from the map or object to its publication. Write to info@helpmapvzla.net stating the published name and what you need. The most common request, \"please take my relative off the map\", is honoured without asking for reasons or justification.",
              pt: "Você pode nos pedir acesso aos dados que temos sobre você, corrigi-los, retirá-los do mapa ou se opor à sua publicação. Escreva para info@helpmapvzla.net indicando o nome publicado e o que você precisa. A solicitação mais frequente, «quero que apaguem meu familiar do mapa», é atendida sem pedir explicações nem justificativa.",
            },
          },
          {
            label: { es: "Cómo tramitamos la solicitud", en: "How we handle the request", pt: "Como tramitamos a solicitação" },
            bullets: [
              { es: "Verificamos de forma razonable que quien escribe es la persona titular o un familiar directo. No pedimos documentos por correo: contrastamos datos que solo esa persona o su familia conocerían. Es un equilibrio deliberado, porque exigir identificación formal en plena emergencia bloquearía a quien más lo necesita.", en: "We reasonably verify that the requester is the data subject or a direct relative. We do not ask for documents by email: we cross-check details only that person or their family would know. This is a deliberate balance: demanding formal ID in the middle of an emergency would block the people who need it most.", pt: "Verificamos de forma razoável que quem escreve é a pessoa titular ou um familiar direto. Não pedimos documentos por e-mail: conferimos dados que só essa pessoa ou sua família conheceriam. É um equilíbrio deliberado, porque exigir identificação formal em plena emergência bloquearia quem mais precisa." },
              { es: "Respondemos en un plazo objetivo de 72 horas y ejecutamos el retiro tan pronto lo confirmamos. Somos un equipo de voluntarios: si tardamos más, insiste, no te estamos ignorando.", en: "We aim to respond within 72 hours and carry out the removal as soon as we confirm it. We are a volunteer team: if we take longer, write again. We are not ignoring you.", pt: "Respondemos em um prazo-alvo de 72 horas e executamos a retirada assim que confirmamos. Somos uma equipe de voluntários: se demorarmos mais, insista, não estamos ignorando você." },
              { es: "Un retiro elimina la ficha de la aplicación pública, del mapa, de la API de lectura y de las páginas compartibles. Las imágenes que ya se hayan compartido en redes por otras personas están fuera de nuestro alcance técnico.", en: "A takedown removes the record from the public app, the map, the read API and the shareable pages. Images others have already shared on social networks are technically beyond our reach.", pt: "Uma retirada elimina a ficha do aplicativo público, do mapa, da API de leitura e das páginas compartilháveis. As imagens que outras pessoas já tenham compartilhado em redes estão fora do nosso alcance técnico." },
              { es: "Registramos cada cambio en una bitácora interna inalterable, para que quede constancia de quién hizo qué y cuándo.", en: "We record every change in an append-only internal log, so there is a record of who did what and when.", pt: "Registramos cada mudança em um log interno inalterável, para que fique constando quem fez o quê e quando." },
            ],
          },
        ],
      },
      {
        heading: { es: "9. Cuánto tiempo conservamos los datos", en: "9. How long we keep data", pt: "9. Por quanto tempo guardamos os dados" },
        blocks: [
          {
            text: {
              es: "Los datos de personas localizadas se publican mientras la respuesta a la emergencia esté activa, porque es entonces cuando sirven para reunir familias. Al cierre de la respuesta el equipo revisa el conjunto completo y retira la publicación, conservando solo cifras agregadas que no identifican a nadie. No fijamos un plazo en meses porque la duración de una emergencia no se conoce de antemano; sí nos comprometemos a que la publicación termine con ella y no se quede en línea por inercia.",
              en: "Data about located people stays published while the emergency response is active, because that is when it serves to reunite families. When the response closes, the team reviews the full dataset and takes the publication down, keeping only aggregate figures that identify no one. We do not set a deadline in months because the duration of an emergency is not known in advance; we do commit that publication ends with it and does not stay online out of inertia.",
              pt: "Os dados de pessoas localizadas ficam publicados enquanto a resposta à emergência estiver ativa, porque é então que servem para reunir famílias. No encerramento da resposta, a equipe revisa o conjunto completo e retira a publicação, guardando apenas números agregados que não identificam ninguém. Não fixamos um prazo em meses porque a duração de uma emergência não se conhece de antemão; comprometemo-nos, sim, a que a publicação termine com ela e não fique online por inércia.",
            },
          },
          {
            text: {
              es: "Los mensajes, reportes y postulaciones se conservan mientras sean necesarios para atenderlos y para dejar constancia del proceso de verificación. Las fotografías aportadas que se rechazan no se publican en ningún momento: viven en un almacenamiento privado y se descartan.",
              en: "Messages, reports and applications are kept as long as they are needed to handle them and to document the verification process. Contributed photographs that are rejected are never published at any point: they live in private storage and are discarded.",
              pt: "As mensagens, reportes e candidaturas são guardados enquanto forem necessários para atendê-los e para registrar o processo de verificação. As fotografias contribuídas que são rejeitadas não são publicadas em momento algum: vivem em um armazenamento privado e são descartadas.",
            },
          },
        ],
      },
      {
        heading: { es: "10. Seguridad", en: "10. Security", pt: "10. Segurança" },
        blocks: [
          {
            bullets: [
              { es: "El acceso a los datos está restringido en la propia base mediante políticas por fila: una persona anónima no puede leer la tabla base, solo la vista pública ya filtrada. Lo comprobamos con un script de verificación que forma parte del repositorio.", en: "Access is restricted in the database itself through row-level policies: an anonymous visitor cannot read the base table, only the already-filtered public view. We verify this with a check script that is part of the repository.", pt: "O acesso aos dados é restrito no próprio banco por políticas por linha: uma pessoa anônima não pode ler a tabela base, apenas a visão pública já filtrada. Comprovamos isso com um script de verificação que faz parte do repositório." },
              { es: "El equipo trabaja con roles diferenciados. Las personas voluntarias publican en directo porque están validadas, y su acceso es revocable en cualquier momento; borrar un registro o un centro queda reservado a administración.", en: "The team works with differentiated roles. Volunteers publish live because they are vetted, and their access is revocable at any time; deleting a record or a centre is reserved to administrators.", pt: "A equipe trabalha com papéis diferenciados. As pessoas voluntárias publicam ao vivo porque são validadas, e seu acesso é revogável a qualquer momento; apagar um registro ou um centro fica reservado à administração." },
              { es: "Las fotografías aportadas por el público, mientras no se revisan, se guardan en un almacenamiento privado: no son accesibles por enlace directo ni siquiera conociéndolo.", en: "Photographs contributed by the public are held in private storage while unreviewed: they are not reachable by direct link, even knowing it.", pt: "As fotografias contribuídas pelo público, enquanto não são revisadas, ficam em um armazenamento privado: não são acessíveis por link direto nem mesmo conhecendo-o." },
              { es: "Toda modificación queda registrada en una bitácora de solo escritura que el equipo consulta a diario.", en: "Every modification is recorded in an append-only log the team reviews daily.", pt: "Toda modificação fica registrada em um log somente de escrita que a equipe consulta diariamente." },
            ],
          },
        ],
      },
      {
        heading: { es: "11. Menores de edad", en: "11. Minors", pt: "11. Menores de idade" },
        blocks: [
          {
            text: {
              es: "Un menor de edad nunca lleva cédula ni fotografía en HelpMap: se muestra «MENOR» y un avatar neutro. La regla está impuesta a nivel de base de datos y se vuelve a aplicar en cada punto de entrada, de manera que no depende de quién cargue el dato ni de que nadie se acuerde de aplicarla.",
              en: "A minor never carries a national ID or a photograph in HelpMap: we show \"MENOR\" and a neutral avatar. The rule is enforced at the database layer and re-applied at every entry point, so it does not depend on who enters the data or on anyone remembering to apply it.",
              pt: "Um menor de idade nunca leva documento nem fotografia no HelpMap: mostra-se «MENOR» e um avatar neutro. A regra é imposta no nível do banco de dados e é reaplicada em cada ponto de entrada, de modo que não depende de quem insere o dado nem de alguém lembrar de aplicá-la.",
            },
          },
          {
            text: {
              es: "Esto responde al artículo 65 de la LOPNNA, que prohíbe exponer la imagen o los datos identificatorios de niños, niñas y adolescentes de forma que pueda perjudicarles, y al artículo 16 de la Convención sobre los Derechos del Niño.",
              en: "This follows article 65 of the LOPNNA, which prohibits exposing the image or identifying data of children and adolescents in ways that may harm them, and article 16 of the Convention on the Rights of the Child.",
              pt: "Isso responde ao artigo 65 da LOPNNA, que proíbe expor a imagem ou os dados identificatórios de crianças e adolescentes de forma que possa prejudicá-los, e ao artigo 16 da Convenção sobre os Direitos da Criança.",
            },
          },
        ],
      },
      {
        heading: { es: "12. Marco normativo y estándares", en: "12. Legal framework and standards", pt: "12. Marco normativo e padrões" },
        blocks: [
          {
            bullets: [
              { es: "Constitución de la República Bolivariana de Venezuela, artículos 28 y 60.", en: "Constitution of the Bolivarian Republic of Venezuela, articles 28 and 60.", pt: "Constituição da República Bolivariana da Venezuela, artigos 28 e 60." },
              { es: "Ley Orgánica para la Protección de Niños, Niñas y Adolescentes (LOPNNA), artículo 65.", en: "Organic Law for the Protection of Children and Adolescents (LOPNNA), article 65.", pt: "Lei Orgânica para a Proteção de Crianças e Adolescentes (LOPNNA), artigo 65." },
              { es: "Ley Especial contra los Delitos Informáticos (2001), artículos 20 a 22.", en: "Special Law against Computer Crimes (2001), articles 20 to 22.", pt: "Lei Especial contra os Delitos Informáticos (2001), artigos 20 a 22." },
              { es: "Reglamento General de Protección de Datos (UE) 2016/679, como estándar de referencia.", en: "General Data Protection Regulation (EU) 2016/679, as a reference standard.", pt: "Regulamento Geral de Proteção de Dados (UE) 2016/679, como padrão de referência." },
              { es: "Convención sobre los Derechos del Niño, artículo 16, y Principios de Naciones Unidas sobre protección de datos personales y privacidad (2018).", en: "Convention on the Rights of the Child, article 16, and United Nations Principles on Personal Data Protection and Privacy (2018).", pt: "Convenção sobre os Direitos da Criança, artigo 16, e Princípios das Nações Unidas sobre proteção de dados pessoais e privacidade (2018)." },
              { es: "Manual del CICR sobre protección de datos en la acción humanitaria y directrices de responsabilidad de datos de OCHA.", en: "ICRC Handbook on Data Protection in Humanitarian Action and OCHA Data Responsibility Guidelines.", pt: "Manual do CICV sobre proteção de dados na ação humanitária e diretrizes de responsabilidade de dados da OCHA." },
            ],
          },
        ],
      },
      {
        heading: { es: "13. Cambios y contacto", en: "13. Changes and contact", pt: "13. Mudanças e contato" },
        blocks: [
          {
            text: {
              es: "Si esta política cambia, actualizamos la fecha del encabezado. Para cualquier duda, solicitud o reclamo sobre el tratamiento de datos, escribe a info@helpmapvzla.net.",
              en: "If this policy changes, we update the date in the header. For any question, request or complaint about data processing, write to info@helpmapvzla.net.",
              pt: "Se esta política mudar, atualizamos a data do cabeçalho. Para qualquer dúvida, solicitação ou reclamação sobre o tratamento de dados, escreva para info@helpmapvzla.net.",
            },
          },
          {
            links: [
              { href: "/docs/privacidad", label: { es: "Resumen en lenguaje llano", en: "Plain-language summary", pt: "Resumo em linguagem simples" } },
              { href: "/docs/terminos", label: { es: "Términos de uso", en: "Terms of use", pt: "Termos de uso" } },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------- Términos de uso
  {
    slug: "terminos",
    title: { es: "Términos de uso", en: "Terms of use", pt: "Termos de uso" },
    intro: {
      es: "Condiciones de uso de HelpMap Venezuela. Son cortas a propósito: lo importante es para qué sirve esta herramienta y qué usos no vamos a tolerar. Última actualización: agosto de 2026.",
      en: "Conditions of use for HelpMap Venezuela. They are deliberately short: what matters is what this tool is for and which uses we will not tolerate. Last updated: August 2026.",
      pt: "Condições de uso do HelpMap Venezuela. São curtas de propósito: o importante é para que serve esta ferramenta e quais usos não vamos tolerar. Última atualização: agosto de 2026.",
    },
    sections: [
      {
        heading: { es: "1. Para qué existe HelpMap", en: "1. What HelpMap is for", pt: "1. Para que existe o HelpMap" },
        blocks: [
          {
            text: {
              es: "HelpMap es una herramienta gratuita y sin fines de lucro para que las familias encuentren a sus seres queridos tras una emergencia, y para visibilizar refugios, puntos de acopio e iniciativas ciudadanas donde se puede ayudar. No cobramos, no mostramos publicidad y no vendemos datos.",
              en: "HelpMap is a free, non-profit tool for families to find their loved ones after an emergency, and to surface shelters, donation points and citizen initiatives where people can help. We do not charge, show advertising or sell data.",
              pt: "O HelpMap é uma ferramenta gratuita e sem fins lucrativos para que as famílias encontrem seus entes queridos após uma emergência, e para dar visibilidade a abrigos, pontos de coleta e iniciativas cidadãs onde é possível ajudar. Não cobramos, não exibimos publicidade e não vendemos dados.",
            },
          },
        ],
      },
      {
        heading: { es: "2. La información es orientativa", en: "2. The information is indicative", pt: "2. A informação é orientativa" },
        blocks: [
          {
            text: {
              es: "Garantizamos la veracidad y la fecha del dato publicado: cada ficha verificada fue confirmada en campo con contactos en centros de salud, y cada ficha muestra cuándo se actualizó por última vez. Lo que no podemos garantizar es que la persona siga en ese centro en este momento: en una emergencia hay traslados constantes. Usa HelpMap como herramienta de búsqueda y contacto, no como un registro oficial, y confirma por teléfono antes de trasladarte.",
              en: "We guarantee the truthfulness and the date of the published data: every verified record was confirmed in the field with contacts at health centres, and every record shows when it was last updated. What we cannot guarantee is that the person is still at that centre right now: in an emergency there are constant transfers. Use HelpMap as a search and contact tool, not as an official registry, and confirm by phone before travelling.",
              pt: "Garantimos a veracidade e a data do dado publicado: cada ficha verificada foi confirmada em campo com contatos em centros de saúde, e cada ficha mostra quando foi atualizada pela última vez. O que não podemos garantir é que a pessoa siga naquele centro neste momento: em uma emergência há transferências constantes. Use o HelpMap como ferramenta de busca e contato, não como um registro oficial, e confirme por telefone antes de se deslocar.",
            },
          },
          {
            text: {
              es: "Los registros sin insignia de verificación son información en proceso de confirmación y deben leerse como tal. La insignia verde indica que ese registro concreto fue verificado.",
              en: "Records without a verification badge are information still being confirmed and should be read as such. The green badge indicates that that specific record was verified.",
              pt: "Os registros sem selo de verificação são informação em processo de confirmação e devem ser lidos como tal. O selo verde indica que aquele registro concreto foi verificado.",
            },
          },
        ],
      },
      {
        heading: { es: "3. Usos prohibidos", en: "3. Prohibited uses", pt: "3. Usos proibidos" },
        blocks: [
          {
            text: {
              es: "Esta base de datos existe para reunir familias. Cualquier uso que la convierta en una herramienta contra las personas listadas está prohibido y, en varios casos, es delito bajo la Ley Especial contra los Delitos Informáticos.",
              en: "This database exists to reunite families. Any use that turns it into a tool against the people listed is prohibited and, in several cases, is a criminal offence under the Special Law against Computer Crimes.",
              pt: "Este banco de dados existe para reunir famílias. Qualquer uso que o transforme em uma ferramenta contra as pessoas listadas é proibido e, em vários casos, é crime sob a Lei Especial contra os Delitos Informáticos.",
            },
          },
          {
            bullets: [
              { es: "Contactar a familias para estafas, extorsiones, cobros o falsas promesas de ayuda.", en: "Contacting families for scams, extortion, charges or false promises of help.", pt: "Contatar famílias para golpes, extorsões, cobranças ou falsas promessas de ajuda." },
              { es: "Recolectar datos de forma masiva para reidentificar, perfilar o localizar personas fuera del propósito de reunificación.", en: "Bulk-collecting data to re-identify, profile or locate people outside the reunification purpose.", pt: "Coletar dados de forma massiva para reidentificar, perfilar ou localizar pessoas fora do propósito de reunificação." },
              { es: "Revender los datos o incorporarlos a productos comerciales.", en: "Reselling the data or incorporating it into commercial products.", pt: "Revender os dados ou incorporá-los a produtos comerciais." },
              { es: "Publicar información falsa, duplicada o intencionalmente engañosa a través de los formularios.", en: "Submitting false, duplicate or intentionally misleading information through the forms.", pt: "Publicar informação falsa, duplicada ou intencionalmente enganosa através dos formulários." },
              { es: "Usar los datos de personas fallecidas para construir conteos de víctimas o material sensacionalista.", en: "Using data about deceased people to build casualty counts or sensationalist material.", pt: "Usar os dados de pessoas falecidas para construir contagens de vítimas ou material sensacionalista." },
              { es: "Intentar acceder a los campos administrativos, al panel del equipo o a la base de datos por fuera de la aplicación pública.", en: "Attempting to access admin fields, the team panel or the database outside the public application.", pt: "Tentar acessar os campos administrativos, o painel da equipe ou o banco de dados fora do aplicativo público." },
            ],
          },
          {
            text: {
              es: "Podemos limitar el acceso, revocar credenciales de voluntariado y denunciar ante las autoridades competentes cualquier uso de este tipo. El uso de la API pública de lectura está sujeto a estas mismas condiciones y a límites de frecuencia por dirección IP.",
              en: "We may limit access, revoke volunteer credentials and report any such use to the competent authorities. Use of the public read API is subject to these same conditions and to per-IP rate limits.",
              pt: "Podemos limitar o acesso, revogar credenciais de voluntariado e denunciar às autoridades competentes qualquer uso desse tipo. O uso da API pública de leitura está sujeito a estas mesmas condições e a limites de frequência por endereço IP.",
            },
          },
        ],
      },
      {
        heading: { es: "4. Lo que envías", en: "4. What you submit", pt: "4. O que você envia" },
        blocks: [
          {
            text: {
              es: "Al enviar un reporte, un aporte o una fotografía declaras que la información es veraz a tu leal saber y entender y que tienes motivo legítimo para compartirla. Nada de lo que envías se publica automáticamente: pasa por verificación humana y podemos rechazarlo. Nunca publicaremos la fotografía de un menor de edad, aunque nos la envíes.",
              en: "By submitting a report, a contribution or a photograph you state that the information is truthful to the best of your knowledge and that you have a legitimate reason to share it. Nothing you submit is published automatically: it goes through human verification and we may reject it. We will never publish a photograph of a minor, even if you send us one.",
              pt: "Ao enviar um reporte, uma contribuição ou uma fotografia, você declara que a informação é verdadeira segundo seu leal saber e entender e que tem motivo legítimo para compartilhá-la. Nada do que você envia é publicado automaticamente: passa por verificação humana e podemos rejeitá-lo. Nunca publicaremos a fotografia de um menor de idade, mesmo que você a envie.",
            },
          },
        ],
      },
      {
        heading: { es: "5. Cuentas de voluntariado", en: "5. Volunteer accounts", pt: "5. Contas de voluntariado" },
        blocks: [
          {
            text: {
              es: "Buscar a una persona en HelpMap no requiere cuenta, registro ni edad mínima: la aplicación pública está abierta a cualquiera. Una cuenta de voluntariado es otra cosa, porque permite publicar en vivo información sobre otras personas, y por eso se otorga solo a quienes el equipo verifica.",
              en: "Searching for someone on HelpMap requires no account, no registration and no minimum age: the public application is open to anyone. A volunteer account is a different matter, because it allows publishing information about other people live, and is therefore granted only to people the team has vetted.",
              pt: "Buscar uma pessoa no HelpMap não exige conta, cadastro nem idade mínima: o aplicativo público está aberto a qualquer pessoa. Uma conta de voluntariado é outra coisa, porque permite publicar ao vivo informação sobre outras pessoas, e por isso é concedida apenas a quem a equipe verifica.",
            },
          },
          {
            bullets: [
              { es: "Debes ser mayor de 18 años para solicitar una cuenta de voluntariado. Al enviar la solicitud lo declaras expresamente.", en: "You must be 18 or older to request a volunteer account. You declare this expressly when you submit the application.", pt: "Você deve ter 18 anos ou mais para solicitar uma conta de voluntariado. Ao enviar a solicitação, você declara isso expressamente." },
              { es: "Cada solicitud la revisa y aprueba una persona administradora. El acceso es revocable en cualquier momento y sin previo aviso.", en: "Every application is reviewed and approved by an administrator. Access is revocable at any time and without prior notice.", pt: "Cada solicitação é revisada e aprovada por uma pessoa administradora. O acesso é revogável a qualquer momento e sem aviso prévio." },
              { es: "Lo que publicas se ve de inmediato: no hay una revisión previa que te corrija. Por eso el acceso se otorga con criterio y se revoca sin discusión ante un uso indebido.", en: "What you publish is visible immediately: there is no prior review to catch a mistake. That is why access is granted carefully and revoked without discussion in case of misuse.", pt: "O que você publica fica visível de imediato: não há revisão prévia que corrija um erro. Por isso o acesso é concedido com critério e revogado sem discussão diante de uso indevido." },
              { es: "Tu cuenta es personal y no se comparte. Cada acción queda registrada en una bitácora inalterable junto con tu identidad.", en: "Your account is personal and is not shared. Every action is recorded in an immutable log along with your identity.", pt: "Sua conta é pessoal e não se compartilha. Cada ação fica registrada em um log inalterável junto com sua identidade." },
              { es: "Puedes pedir que cerremos tu cuenta cuando quieras escribiendo a info@helpmapvzla.net.", en: "You can ask us to close your account at any time by writing to info@helpmapvzla.net.", pt: "Você pode pedir que fechemos sua conta quando quiser escrevendo para info@helpmapvzla.net." },
            ],
          },
        ],
      },
      {
        heading: { es: "6. Licencias y reutilización", en: "6. Licences and reuse", pt: "6. Licenças e reutilização" },
        blocks: [
          {
            bullets: [
              { es: "El código de HelpMap es abierto, bajo licencia MIT: puedes leerlo, auditarlo, reutilizarlo y desplegarlo en tu país.", en: "HelpMap's code is open, under the MIT licence: you can read, audit, reuse and deploy it in your country.", pt: "O código do HelpMap é aberto, sob licença MIT: você pode lê-lo, auditá-lo, reutilizá-lo e implantá-lo no seu país." },
              { es: "Los datos de refugios y puntos de acopio provienen en parte de AcopioVE, bajo licencia CC BY 4.0: si los reutilizas, debes atribuirlos a acopiove.org.", en: "Shelter and donation-point data comes in part from AcopioVE, under a CC BY 4.0 licence: if you reuse it, you must attribute it to acopiove.org.", pt: "Os dados de abrigos e pontos de coleta vêm em parte do AcopioVE, sob licença CC BY 4.0: se você os reutilizar, deve atribuí-los a acopiove.org." },
              { es: "Los mapas base son de OpenStreetMap y sus colaboradores, bajo licencia ODbL.", en: "Base maps are by OpenStreetMap and its contributors, under the ODbL licence.", pt: "Os mapas base são do OpenStreetMap e seus colaboradores, sob licença ODbL." },
              { es: "Los datos de personas no se licencian para reutilización: son datos personales sensibles publicados con una finalidad concreta y acotada.", en: "Data about people is not licensed for reuse: it is sensitive personal data published for one specific, bounded purpose.", pt: "Os dados de pessoas não são licenciados para reutilização: são dados pessoais sensíveis publicados com uma finalidade concreta e delimitada." },
            ],
          },
        ],
      },
      {
        heading: { es: "7. Sin garantías y disponibilidad", en: "7. No warranty and availability", pt: "7. Sem garantias e disponibilidade" },
        blocks: [
          {
            text: {
              es: "HelpMap se ofrece «tal cual», construido por voluntarios en medio de una emergencia y con recursos mínimos. Hacemos todo lo posible por mantenerlo en línea y actualizado, pero no podemos garantizar disponibilidad continua ni asumir responsabilidad por decisiones tomadas únicamente a partir de la información publicada. Durante los mantenimientos retiramos datos para reverificarlos y lo avisamos con un aviso visible en la aplicación.",
              en: "HelpMap is offered \"as is\", built by volunteers in the middle of an emergency and with minimal resources. We do everything we can to keep it online and up to date, but we cannot guarantee continuous availability or accept liability for decisions taken solely on the basis of the published information. During maintenance we pull data down to re-verify it, and we say so with a visible notice in the app.",
              pt: "O HelpMap é oferecido «como está», construído por voluntários em meio a uma emergência e com recursos mínimos. Fazemos todo o possível para mantê-lo online e atualizado, mas não podemos garantir disponibilidade contínua nem assumir responsabilidade por decisões tomadas unicamente a partir da informação publicada. Durante as manutenções retiramos dados para reverificá-los e avisamos com um aviso visível no aplicativo.",
            },
          },
        ],
      },
      {
        heading: { es: "8. Ley aplicable y contacto", en: "8. Applicable law and contact", pt: "8. Lei aplicável e contato" },
        blocks: [
          {
            text: {
              es: "Estos términos se rigen por las leyes de la República Bolivariana de Venezuela. Para dudas, reclamos o solicitudes sobre tus datos, escribe a info@helpmapvzla.net.",
              en: "These terms are governed by the laws of the Bolivarian Republic of Venezuela. For questions, complaints or requests about your data, write to info@helpmapvzla.net.",
              pt: "Estes termos são regidos pelas leis da República Bolivariana da Venezuela. Para dúvidas, reclamações ou solicitações sobre seus dados, escreva para info@helpmapvzla.net.",
            },
          },
          {
            links: [
              { href: "/docs/politica-privacidad", label: { es: "Política de privacidad", en: "Privacy policy", pt: "Política de privacidade" } },
              { href: "https://github.com/GiorgyArmani/helpmap-venezuela", label: { es: "Código en GitHub (MIT)", en: "Code on GitHub (MIT)", pt: "Código no GitHub (MIT)" } },
            ],
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------- Para voluntarios
  {
    slug: "voluntarios",
    title: { es: "Para voluntarios", en: "For volunteers", pt: "Para voluntários" },
    intro: {
      es: "HelpMap es un esfuerzo ciudadano. Mientras más datos podamos confirmar, más rápido llenamos el mapa y más familias se reúnen.",
      en: "HelpMap is a citizen effort. The more data we can confirm, the faster we fill the map and the more families reunite.",
      pt: "O HelpMap é um esforço cidadão. Quanto mais dados conseguirmos confirmar, mais rápido preenchemos o mapa e mais famílias se reencontram.",
    },
    sections: [
      {
        heading: { es: "A quién buscamos", en: "Who we're looking for", pt: "Quem procuramos" },
        blocks: [
          {
            text: {
              es: "Médicos, enfermeros, personal de salud y rescatistas con acceso a información veraz desde hospitales y refugios.",
              en: "Doctors, nurses, health workers and rescuers with access to truthful information from hospitals and shelters.",
              pt: "Médicos, enfermeiros, profissionais de saúde e socorristas com acesso a informação verdadeira de hospitais e abrigos.",
            },
          },
        ],
      },
      {
        heading: { es: "Cómo sumarse", en: "How to join", pt: "Como participar" },
        blocks: [
          {
            text: {
              es: "Escríbenos con tu perfil y tus fuentes de información para darte acceso. Cada voluntario se verifica antes de habilitarlo: así protegemos la veracidad de los datos.",
              en: "Write to us with your profile and your information sources so we can grant you access. Every volunteer is vetted before being enabled. That's how we protect the accuracy of the data.",
              pt: "Escreva para nós com seu perfil e suas fontes de informação para liberarmos seu acesso. Cada voluntário é verificado antes de ser habilitado: é assim que protegemos a veracidade dos dados.",
            },
          },
        ],
      },
      {
        heading: { es: "Qué puedes hacer", en: "What you can do", pt: "O que você pode fazer" },
        blocks: [
          {
            bullets: [
              { es: "Agregar y editar personas y centros desde el panel de voluntario.", en: "Add and edit people and centres from the volunteer panel.", pt: "Adicionar e editar pessoas e centros pelo painel de voluntário." },
              { es: 'Subir listas: fotografía una lista manuscrita o impresa y nosotros la digitalizamos.', en: 'Upload lists: photograph a handwritten or printed list and we digitize it.', pt: 'Enviar listas: fotografe uma lista manuscrita ou impressa e nós a digitalizamos.' },
              { es: "Reportar rescatados con vida y actualizar necesidades de refugios y acopios.", en: "Report people rescued alive and update shelter/donation-centre needs.", pt: "Reportar pessoas resgatadas com vida e atualizar necessidades de abrigos e pontos de coleta." },
              { es: "Eres de confianza: lo que publicas se refleja de inmediato, y el acceso es revocable en cualquier momento.", en: "You're trusted: what you publish reflects immediately, and access is revocable at any time.", pt: "Você é de confiança: o que você publica aparece de imediato, e o acesso pode ser revogado a qualquer momento." },
              { es: "Eliminar registros o centros queda solo para administradores.", en: "Deleting records or centres is admin-only.", pt: "Excluir registros ou centros é exclusivo dos administradores." },
            ],
          },
        ],
      },
      {
        heading: { es: "Privacidad que debes respetar", en: "Privacy you must respect", pt: "Privacidade que você deve respeitar" },
        blocks: [
          {
            text: {
              es: "Nunca cargues foto ni cédula de un menor (el sistema fuerza \"MENOR\"). No manejes públicamente la procedencia ni el servicio médico.",
              en: "Never upload a minor's photo or ID (the system forces \"MENOR\"). Don't handle the home origin or medical service publicly.",
              pt: "Nunca envie foto nem documento de um menor (o sistema força \"MENOR\"). Não trate publicamente a procedência nem o serviço médico.",
            },
          },
        ],
      },
      {
        heading: { es: "Contacto", en: "Contact", pt: "Contato" },
        blocks: [
          {
            text: {
              es: "Escríbenos a info@helpmapvzla.net o por el botón de voluntariado en la app.",
              en: "Write to info@helpmapvzla.net or use the volunteer button in the app.",
              pt: "Escreva para info@helpmapvzla.net ou use o botão de voluntariado no app.",
            },
          },
        ],
      },
    ],
  },

  // ------------------------------------------- Manual del voluntario (panel staff)
  // Step-by-step manual of the staff panel. This is the doc the welcome email links
  // to (lib/email.ts sendVolunteerWelcome), so it must stay faithful to what the
  // panel actually does — tab names mirror data.ts (tabNews/tabPeople/…).
  {
    slug: "manual-voluntario",
    title: { es: "Manual del voluntario", en: "Volunteer manual", pt: "Manual do voluntário" },
    intro: {
      es: "Cómo funciona HelpMap por dentro, hasta dónde llega tu acceso y qué hace cada pestaña del panel. Si es tu primer día, lee los apartados 1 al 4: ahí está lo que necesitas para trabajar sin romper nada. El resto es referencia por pestaña.",
      en: "How HelpMap works under the hood, how far your access goes, and what each tab of the panel does. If it's your first day, read sections 1 to 4: that's everything you need to work without breaking anything. The rest is per-tab reference.",
      pt: "Como o HelpMap funciona por dentro, até onde vai o seu acesso e o que faz cada aba do painel. Se é o seu primeiro dia, leia as seções 1 a 4: ali está o que você precisa para trabalhar sem quebrar nada. O resto é referência por aba.",
    },
    sections: [
      {
        heading: { es: "1. Entrar al panel", en: "1. Getting into the panel", pt: "1. Entrar no painel" },
        blocks: [
          {
            bullets: [
              { es: "Inicia sesión en helpmapvzla.net/login con el correo con el que te aprobamos.", en: "Sign in at helpmapvzla.net/login with the email we approved you with.", pt: "Faça login em helpmapvzla.net/login com o e-mail pelo qual aprovamos você." },
              { es: "Ya dentro del mapa, toca el ícono de engranaje en la barra superior: ese es tu panel.", en: "Once in the map, tap the gear icon in the top bar: that's your panel.", pt: "Já dentro do mapa, toque no ícone de engrenagem na barra superior: esse é o seu painel." },
              { es: "El punto rojo sobre el engranaje cuenta lo que espera revisión (aportes del público y reportes).", en: "The red dot on the gear counts what's awaiting review (public contributions and reports).", pt: "O ponto vermelho sobre a engrenagem conta o que está aguardando revisão (contribuições do público e relatos)." },
              { es: 'El botón "?" en la cabecera del panel reabre el tour de voluntarios cuando quieras.', en: 'The "?" button in the panel header reopens the volunteer tour any time.', pt: 'O botão "?" no cabeçalho do painel reabre o tour de voluntários quando você quiser.' },
            ],
          },
        ],
      },
      {
        heading: { es: "2. Cómo funciona HelpMap por dentro", en: "2. How HelpMap works under the hood", pt: "2. Como o HelpMap funciona por dentro" },
        blocks: [
          {
            text: {
              es: "HelpMap no es una sola base a la que todo el mundo escribe. Los datos entran por varias vías, se depuran, y el público lee una copia filtrada. Entender ese recorrido te evita el 90% de los errores.",
              en: "HelpMap isn't a single database everyone writes to. Data comes in through several routes, gets cleaned up, and the public reads a filtered copy. Understanding that path avoids 90% of mistakes.",
              pt: "O HelpMap não é um único banco em que todo mundo escreve. Os dados entram por várias vias, são depurados, e o público lê uma cópia filtrada. Entender esse percurso evita 90% dos erros.",
            },
          },
          {
            label: { es: "De dónde salen los datos", en: "Where the data comes from", pt: "De onde vêm os dados" },
            bullets: [
              {
                es: "Listas de campo: las fotos que suben los voluntarios se transcriben con un proceso automático y pasan por una hoja de trabajo donde se normalizan y se eliminan duplicados. Solo lo ya depurado llega al mapa.",
                en: "Field lists: the photos volunteers upload are transcribed by an automated process and go through a working sheet where they're normalized and de-duplicated. Only the cleaned-up result reaches the map.",
                pt: "Listas de campo: as fotos que os voluntários enviam são transcritas por um processo automático e passam por uma planilha de trabalho onde são normalizadas e têm as duplicatas removidas. Só o que já foi depurado chega ao mapa.",
              },
              {
                es: 'Formulario público "Colaborar → Aportar datos": nunca escribe directo en el mapa. Cae en esa misma cola de depuración y alguien lo revisa antes de que exista como registro.',
                en: 'Public "Collaborate → Contribute data" form: it never writes to the map directly. It lands in that same cleanup queue and someone reviews it before it exists as a record.',
                pt: 'Formulário público "Colaborar → Contribuir com dados": nunca escreve direto no mapa. Cai nessa mesma fila de depuração e alguém revisa antes de virar um registro.',
              },
              {
                es: "Tu panel: es la única vía que escribe directo en la base y se ve al instante. Por eso es la más rápida y también la que más cuidado exige.",
                en: "Your panel: it's the only route that writes straight to the database and shows up instantly. That's why it's the fastest, and the one that demands the most care.",
                pt: "Seu painel: é a única via que escreve direto no banco e aparece na hora. Por isso é a mais rápida e também a que exige mais cuidado.",
              },
              {
                es: "Aportes del público a un registro que ya existe (una foto, un dato nuevo): van a una cola de moderación que resuelves tú, dentro de la ficha de esa persona.",
                en: "Public contributions to a record that already exists (a photo, a new detail): they go to a moderation queue that you resolve, inside that person's card.",
                pt: "Contribuições do público a um registro que já existe (uma foto, um dado novo): vão para uma fila de moderação que você resolve, dentro da ficha daquela pessoa.",
              },
              {
                es: "Reportes de desaparecidos: son pistas para que busques en la base, no registros públicos. Nunca aparecen en el mapa.",
                en: "Missing-person reports: they're leads for you to search the database with, not public records. They never appear on the map.",
                pt: "Relatos de desaparecidos: são pistas para você buscar no banco, não registros públicos. Nunca aparecem no mapa.",
              },
              {
                es: "Refugios y centros de acopio: se sincronizan a diario con AcopioVE. Si tú editas las necesidades de un lugar, tu versión manda; la sincronización solo la reemplaza si allá actualizan ese mismo lugar después que tú.",
                en: "Shelters and donation centres: they sync daily with AcopioVE. If you edit a place's needs, your version wins; the sync only replaces it if they update that same place after you did.",
                pt: "Abrigos e pontos de coleta: sincronizam diariamente com o AcopioVE. Se você editar as necessidades de um lugar, a sua versão prevalece; a sincronização só a substitui se lá atualizarem esse mesmo lugar depois de você.",
              },
            ],
          },
          {
            label: { es: "Lo que ve el público no es lo que ves tú", en: "What the public sees isn't what you see", pt: "O que o público vê não é o que você vê" },
            text: {
              es: "El público no lee la base: lee una copia filtrada de ella. Ahí nunca aparecen la procedencia ni el servicio médico, los menores nunca llevan cédula ni foto, y una foto solo se muestra si el registro está verificado y es adulto. No es una regla de pantalla que se pueda saltar: está impuesta en la propia base de datos. Aunque escribas ese dato, no se publica.",
              en: "The public doesn't read the database: it reads a filtered copy of it. Home origin and medical service never appear there, minors never carry an ID or a photo, and a photo only shows if the record is verified and an adult. This isn't a screen-level rule you can bypass: it's enforced in the database itself. Even if you enter that data, it won't be published.",
              pt: "O público não lê o banco: lê uma cópia filtrada dele. Ali nunca aparecem a procedência nem o serviço médico, menores nunca levam documento nem foto, e uma foto só é exibida se o registro estiver verificado e for de adulto. Não é uma regra de tela que se possa burlar: está imposta no próprio banco de dados. Mesmo que você escreva esse dado, ele não é publicado.",
            },
          },
          {
            label: { es: "La base se resincroniza sola", en: "The database re-syncs on its own", pt: "O banco se ressincroniza sozinho" },
            text: {
              es: "Cada pocos minutos la base vuelve a leer la hoja fuente del equipo de datos. Tu edición en el panel queda marcada con fecha para que esa sincronización no la pise. Si aun así ves que un dato «vuelve atrás», avísale al equipo: significa que la hoja fuente dice otra cosa y hay que corregirla ahí, no volver a editarlo cada rato.",
              en: "Every few minutes the database re-reads the data team's source sheet. Your panel edit is timestamped so that sync won't overwrite it. If you still see a value «revert», tell the team: it means the source sheet says something different and it has to be fixed there, not re-edited over and over.",
              pt: "A cada poucos minutos o banco volta a ler a planilha-fonte da equipe de dados. Sua edição no painel fica marcada com data para que essa sincronização não a atropele. Se ainda assim você vir um dado «voltar atrás», avise a equipe: significa que a planilha-fonte diz outra coisa e é lá que precisa ser corrigida, não reeditar a toda hora.",
            },
          },
          {
            label: { es: "Todo queda registrado", en: "Everything is logged", pt: "Tudo fica registrado" },
            text: {
              es: "Cada cambio guarda automáticamente quién lo hizo, qué cambió y cuándo. Ese registro lo escribe la base, no la app: no se puede editar ni borrar, ni siquiera desde el panel. Lo ves en la pestaña Novedades. No está ahí para vigilarte, sino para poder reconstruir qué pasó cuando un dato sale mal.",
              en: "Every change automatically records who made it, what changed and when. That log is written by the database, not the app: it can't be edited or deleted, not even from the panel. You see it in the Activity tab. It isn't there to watch you, but to reconstruct what happened when data goes wrong.",
              pt: "Cada alteração guarda automaticamente quem fez, o que mudou e quando. Esse registro é escrito pelo banco, não pelo app: não dá para editar nem apagar, nem mesmo pelo painel. Você o vê na aba Novidades. Ele não está ali para vigiar você, e sim para permitir reconstruir o que aconteceu quando um dado sai errado.",
            },
          },
        ],
      },
      {
        heading: { es: "3. Tu nivel de acceso", en: "3. Your access level", pt: "3. Seu nível de acesso" },
        blocks: [
          {
            text: {
              es: "Hay tres niveles: el público, el voluntario (tú) y el administrador. El tuyo te deja crear y corregir casi todo, pero no destruir nada ni repartir accesos.",
              en: "There are three levels: the public, the volunteer (you) and the administrator. Yours lets you create and correct almost anything, but not destroy anything or hand out access.",
              pt: "Há três níveis: o público, o voluntário (você) e o administrador. O seu permite criar e corrigir quase tudo, mas não destruir nada nem distribuir acessos.",
            },
          },
          {
            label: { es: "Sí puedes", en: "You can", pt: "Você pode" },
            bullets: [
              { es: "Crear y editar personas: datos, centro y estatus (Ingresado, De alta, Fallecido).", en: "Create and edit people: details, centre and status (Admitted, Discharged, Deceased).", pt: "Criar e editar pessoas: dados, centro e status (Internado, Alta, Falecido)." },
              { es: 'Marcar y desmarcar "Verificado", que es lo que publica la foto y pone el check verde.', en: 'Turn "Verified" on and off: it is what publishes the photo and shows the green check.', pt: 'Marcar e desmarcar "Verificado", que é o que publica a foto e coloca o visto verde.' },
              { es: "Crear y editar centros de cualquier tipo (hospital, refugio, morgue, acopio, iniciativa civil), incluidas sus necesidades y sus contactos.", en: "Create and edit centres of any type (hospital, shelter, morgue, donation centre, civic initiative), including their needs and contacts.", pt: "Criar e editar centros de qualquer tipo (hospital, abrigo, necrotério, ponto de coleta, iniciativa civil), incluindo suas necessidades e contatos." },
              { es: "Subir listas fotografiadas al proceso de digitalización.", en: "Upload photographed lists into the digitization process.", pt: "Enviar listas fotografadas para o processo de digitalização." },
              { es: 'Crear y editar rescatados, y "Trasladarlos" cuando confirmes a qué centro llegaron.', en: 'Create and edit rescued people, and "Transfer" them when you confirm which centre they reached.', pt: 'Criar e editar resgatados e "Transferi-los" quando você confirmar a que centro chegaram.' },
              { es: "Aprobar o rechazar los aportes que manda el público sobre un registro.", en: "Approve or reject the contributions the public sends about a record.", pt: "Aprovar ou rejeitar as contribuições que o público envia sobre um registro." },
              { es: "Revisar y cerrar reportes de desaparecidos, con los datos de contacto de quien reporta.", en: "Review and close missing-person reports, with the contact details of whoever reported.", pt: "Revisar e encerrar relatos de desaparecidos, com os dados de contato de quem relatou." },
              { es: "Agregar y editar las organizaciones que aparecen en la sección de donaciones.", en: "Add and edit the organizations listed in the donations section.", pt: "Adicionar e editar as organizações que aparecem na seção de doações." },
              { es: "Ver la bitácora completa de la plataforma.", en: "See the platform's full activity log.", pt: "Ver o registro completo de atividade da plataforma." },
            ],
          },
          {
            label: { es: "No puedes: es solo de administrador", en: "You can't: admin only", pt: "Você não pode: é só de administrador" },
            bullets: [
              { es: "Borrar cualquier cosa: personas, centros, rescatados u organizaciones. Puedes corregirlas todas, pero eliminar no.", en: "Delete anything: people, centres, rescued records or organizations. You can correct all of them, but not remove them.", pt: "Apagar qualquer coisa: pessoas, centros, resgatados ou organizações. Você pode corrigir todos, mas excluir não." },
              { es: "Crear, aprobar o revocar voluntarios.", en: "Create, approve or revoke volunteers.", pt: "Criar, aprovar ou revogar voluntários." },
              { es: "Activar el aviso de mantenimiento que ve todo el sitio.", en: "Turn on the maintenance notice the whole site sees.", pt: "Ativar o aviso de manutenção que todo o site vê." },
              { es: "Cambiar las reglas de privacidad o tocar la base de datos por fuera de la app.", en: "Change the privacy rules or touch the database outside the app.", pt: "Mudar as regras de privacidade ou mexer no banco de dados fora do app." },
            ],
          },
          {
            label: { es: "Por qué el borrado no es tuyo", en: "Why deleting isn't yours", pt: "Por que apagar não é atribuição sua" },
            text: {
              es: "Borrar un centro arrastra consigo a todas las personas registradas ahí, y un registro borrado por error es alguien que una familia deja de encontrar. Si algo está mal, corrígelo o cámbiale el estatus y avísale al equipo: siempre es mejor que eliminarlo. Este límite no es una barrera técnica que se pueda saltar desde el panel: está en el servidor, no en el botón.",
              en: "Deleting a centre drags along everyone registered there, and a record deleted by mistake is someone a family stops finding. If something is wrong, correct it or change its status and tell the team: that's always better than removing it. This limit isn't a technical barrier you can bypass from the panel: it lives on the server, not in the button.",
              pt: "Apagar um centro arrasta junto todas as pessoas registradas ali, e um registro apagado por engano é alguém que uma família deixa de encontrar. Se algo está errado, corrija ou mude o status e avise a equipe: é sempre melhor do que excluir. Esse limite não é uma barreira de tela que se possa contornar pelo painel: ele está no servidor, não no botão.",
            },
          },
          {
            label: { es: "Tu acceso es revocable", en: "Your access is revocable", pt: "Seu acesso é revogável" },
            text: {
              es: "Podemos quitarte el acceso en cualquier momento, y eso no es desconfianza: es justo lo que nos permite darte publicación inmediata sin una cola de revisión. Si pierdes el teléfono o crees que alguien entró a tu cuenta, avísanos de una vez: se corta en un minuto y no pasa nada.",
              en: "We can remove your access at any time, and that isn't distrust: it's exactly what lets us give you instant publishing with no review queue. If you lose your phone or think someone got into your account, tell us right away: it's cut off in a minute and nothing else happens.",
              pt: "Podemos retirar seu acesso a qualquer momento, e isso não é desconfiança: é justamente o que nos permite dar publicação imediata sem uma fila de revisão. Se você perder o celular ou achar que alguém entrou na sua conta, avise na hora: o acesso é cortado em um minuto e nada mais acontece.",
            },
          },
        ],
      },
      {
        heading: { es: "4. Lo que publicas sale de inmediato", en: "4. What you publish goes live immediately", pt: "4. O que você publica sai na hora" },
        blocks: [
          {
            text: {
              es: "No hay una cola que revise tus cambios: eres una persona de confianza y lo que guardas se ve al instante en el mapa público. Por eso el cuidado va antes de guardar, no después. Todo queda registrado con tu nombre en la bitácora, y el acceso es revocable en cualquier momento.",
              en: "There is no queue reviewing your changes: you are a trusted person and what you save appears on the public map instantly. That's why the care goes before saving, not after. Everything is logged under your name in the audit log, and access is revocable at any time.",
              pt: "Não há uma fila revisando suas alterações: você é uma pessoa de confiança e o que você salva aparece na hora no mapa público. Por isso o cuidado vem antes de salvar, não depois. Tudo fica registrado com o seu nome no histórico, e o acesso é revogável a qualquer momento.",
            },
          },
        ],
      },
      {
        heading: { es: "5. Novedades", en: "5. Activity", pt: "5. Novidades" },
        blocks: [
          {
            text: {
              es: "La primera pestaña muestra qué se ha movido en la plataforma y qué falta por revisar. Se actualiza sola cada minuto. Los avisos pendientes te llevan directo al sitio donde se resuelven.",
              en: "The first tab shows what has moved on the platform and what is still pending review. It refreshes on its own every minute. The pending pills take you straight to where each one is resolved.",
              pt: "A primeira aba mostra o que se moveu na plataforma e o que falta revisar. Ela se atualiza sozinha a cada minuto. Os avisos pendentes levam você direto ao lugar onde cada um se resolve.",
            },
          },
        ],
      },
      {
        heading: { es: "6. Personas", en: "6. People", pt: "6. Pessoas" },
        blocks: [
          {
            bullets: [
              { es: "Agrega o edita a una persona: apellidos, nombres, cédula, edad, sexo, centro y estatus (Ingresado, De alta, Fallecido).", en: "Add or edit a person: surnames, names, ID, age, sex, centre and status (Admitted, Discharged, Deceased).", pt: "Adicione ou edite uma pessoa: sobrenomes, nomes, documento, idade, sexo, centro e status (Internado, Alta, Falecido)." },
              { es: 'El interruptor "Verificado" es lo que hace pública la foto y confirma el registro con el check verde. Márcalo solo si confirmaste el dato en campo.', en: 'The "Verified" switch is what makes the photo public and confirms the record with the green check. Only turn it on if you confirmed the data in the field.', pt: 'O interruptor "Verificado" é o que torna a foto pública e confirma o registro com o visto verde. Marque-o só se você confirmou o dado em campo.' },
              { es: 'Si una fila tiene una insignia ámbar "N ⬆", alguien del público aportó una foto o información a ese registro: ábrela con el lápiz y aprueba o rechaza dentro de la ficha.', en: 'If a row shows an amber "N ⬆" badge, someone from the public contributed a photo or info to that record: open it with the pencil and approve or reject inside the card.', pt: 'Se uma linha tem um selo âmbar "N ⬆", alguém do público contribuiu com uma foto ou informação para esse registro: abra-a com o lápis e aprove ou rejeite dentro da ficha.' },
              { es: "Antes de aprobar una foto, corrobórala con una persona. Nunca publiques una cara que no puedas sostener.", en: "Before approving a photo, corroborate it with a person. Never publish a face you can't stand behind.", pt: "Antes de aprovar uma foto, confirme-a com uma pessoa. Nunca publique um rosto que você não possa sustentar." },
            ],
          },
        ],
      },
      {
        heading: { es: "7. Centros", en: "7. Centres", pt: "7. Centros" },
        blocks: [
          {
            bullets: [
              { es: "Agrega hospitales, refugios, morgues y centros de acopio. Al escribir la dirección, el buscador rellena estado, municipio y coordenadas.", en: "Add hospitals, shelters, morgues and donation centres. Typing the address auto-fills state, municipality and coordinates.", pt: "Adicione hospitais, abrigos, necrotérios e pontos de coleta. Ao escrever o endereço, a busca preenche estado, município e coordenadas." },
              { es: "Verifica el pin en el mapa antes de guardar: un pin mal puesto manda a una familia asustada al lugar equivocado.", en: "Check the pin on the map before saving: a misplaced pin sends a frightened family to the wrong place.", pt: "Confira o pino no mapa antes de salvar: um pino mal colocado manda uma família assustada para o lugar errado." },
              { es: 'En refugios y centros de acopio aparece el bloque "Necesidades": qué recibe el lugar y qué necesita ahora. Es lo que la gente ve para poder ayudar.', en: 'Shelters and donation centres show the "Needs" block: what the place receives and what it needs right now. That is what people see in order to help.', pt: 'Em abrigos e pontos de coleta aparece o bloco "Necessidades": o que o lugar recebe e do que precisa agora. É isso que as pessoas veem para poder ajudar.' },
              { es: "Borrar un centro es solo para administradores, porque arrastra consigo a las personas registradas ahí.", en: "Deleting a centre is admin-only, because it drags along the people registered there.", pt: "Apagar um centro é só para administradores, porque arrasta junto as pessoas registradas ali." },
            ],
          },
        ],
      },
      {
        heading: { es: "8. Donaciones", en: "8. Donations", pt: "8. Doações" },
        blocks: [
          {
            text: {
              es: "Las organizaciones que recogen dinero o insumos se listan aquí: nombre, qué hacen, su red social, el enlace para donar y los datos para recibir donaciones (Pago Móvil, cuenta, Zelle). Puedes agregarlas y editarlas. Comprueba que el enlace y los datos bancarios sean los que la propia organización publica: aquí un error manda dinero al lugar equivocado.",
              en: "Organizations collecting money or supplies are listed here: name, what they do, their social account, the donate link and the details to receive donations (Pago Móvil, bank account, Zelle). You can add and edit them. Check that the link and the banking details match what the organization itself publishes: a mistake here sends money to the wrong place.",
              pt: "As organizações que arrecadam dinheiro ou insumos são listadas aqui: nome, o que fazem, a rede social, o link para doar e os dados para receber doações (Pago Móvil, conta, Zelle). Você pode adicioná-las e editá-las. Confira se o link e os dados bancários são os que a própria organização publica: aqui um erro manda dinheiro para o lugar errado.",
            },
          },
        ],
      },
      {
        heading: { es: "9. Subir listas", en: "9. Upload lists", pt: "9. Enviar listas" },
        blocks: [
          {
            text: {
              es: "Es la vía más rápida en campo: fotografía la lista manuscrita o impresa y nosotros la digitalizamos. Puedes seleccionar varias fotos de una vez (una por página) y todas van al mismo centro. Indica la fecha a la que corresponde el dato si no es de hoy. Verás el progreso y un aviso que se queda en pantalla diciendo cuántas se enviaron; si alguna falla, reintenta solo esa.",
              en: "This is the fastest route in the field: photograph the handwritten or printed list and we digitize it. You can select several photos at once (one per page) and they all go to the same centre. Set the date the data corresponds to if it isn't today. You'll see progress and a message that stays on screen saying how many were sent; if one fails, retry just that one.",
              pt: "É a via mais rápida em campo: fotografe a lista manuscrita ou impressa e nós a digitalizamos. Você pode selecionar várias fotos de uma vez (uma por página) e todas vão para o mesmo centro. Indique a data a que o dado corresponde se não for de hoje. Você verá o progresso e um aviso que fica na tela dizendo quantas foram enviadas; se alguma falhar, reenvie só aquela.",
            },
          },
        ],
      },
      {
        heading: { es: "10. Rescatados", en: "10. Rescued", pt: "10. Resgatados" },
        blocks: [
          {
            text: {
              es: "Para gente sacada con vida que todavía no sabemos a dónde fue trasladada. Publicarla permite que su familia sepa que está viva mientras se confirma el resto. Cuando averigües a qué centro llegó y en qué estado, usa \"Trasladar\": el registro pasa a ser una persona en el mapa y sale de la lista de rescatados.",
              en: "For people pulled out alive whose transfer destination we don't know yet. Publishing them lets their family know they're alive while the rest is confirmed. When you find out which centre they reached and in what condition, use \"Transfer\": the record becomes a person on the map and leaves the rescued list.",
              pt: "Para pessoas retiradas com vida que ainda não sabemos para onde foram levadas. Publicá-las permite que a família saiba que estão vivas enquanto o resto é confirmado. Quando você descobrir a que centro chegou e em que estado, use \"Transferir\": o registro passa a ser uma pessoa no mapa e sai da lista de resgatados.",
            },
          },
        ],
      },
      {
        heading: { es: "11. Reportes", en: "11. Reports", pt: "11. Relatos" },
        blocks: [
          {
            text: {
              es: "Aquí llegan las familias que buscan a alguien. No son registros públicos: son pistas para que busques en la base. Márcalos como revisados o ciérralos para que el equipo sepa cuáles ya se atendieron.",
              en: "This is where families searching for someone arrive. They are not public records: they're leads for you to search the database with. Mark them reviewed or close them so the team knows which ones were handled.",
              pt: "Aqui chegam as famílias que procuram alguém. Não são registros públicos: são pistas para você buscar no banco. Marque-os como revisados ou encerre-os para que a equipe saiba quais já foram atendidos.",
            },
          },
        ],
      },
      {
        heading: { es: "12. Reglas que no se rompen", en: "12. Rules that are never broken", pt: "12. Regras que não se quebram" },
        blocks: [
          {
            bullets: [
              { es: "Menores: nunca foto, nunca cédula. El sistema lo fuerza, pero no lo intentes.", en: "Minors: never a photo, never an ID. The system enforces it, but don't try it.", pt: "Menores: nunca foto, nunca documento. O sistema força isso, mas nem tente." },
              { es: "La procedencia (de dónde vive la persona) y el servicio médico jamás se muestran en público. Nombre + foto + dirección es una vía de acoso.", en: "Home origin and medical service are never shown publicly. Name + photo + address is a targeting vector.", pt: "A procedência (onde a pessoa mora) e o serviço médico jamais são mostrados publicamente. Nome + foto + endereço é uma via de perseguição." },
              { es: "Un fallecido solo se publica cuando está verificado, y se trata con respeto: sin alarmismo, sin cifras para captura de pantalla.", en: "A deceased record is only published once verified, and is treated with respect: no alarmism, no figures made for screenshots.", pt: "Um falecido só é publicado quando está verificado, e é tratado com respeito: sem alarmismo, sem números feitos para print." },
              { es: "Ante la duda, elige la opción más restrictiva y pregúntale al equipo. Nadie te va a reclamar por preguntar.", en: "When in doubt, choose the more restrictive option and ask the team. No one will fault you for asking.", pt: "Na dúvida, escolha a opção mais restritiva e pergunte à equipe. Ninguém vai reclamar por você perguntar." },
            ],
          },
        ],
      },
      {
        heading: { es: "13. Si estás sin señal", en: "13. If you're offline", pt: "13. Se você estiver sem sinal" },
        blocks: [
          {
            text: {
              es: "La app guarda lo último que cargó, así que puedes seguir consultando sin conexión; verás un aviso de que los datos pueden estar desactualizados. Para guardar cambios sí hace falta conexión: si algo no guarda, espera a tener señal y vuelve a intentarlo antes de darlo por hecho.",
              en: "The app keeps the last data it loaded, so you can keep consulting offline; you'll see a notice that the data may be out of date. Saving changes does need a connection: if something doesn't save, wait for signal and try again before assuming it went through.",
              pt: "O app guarda o último conteúdo carregado, então você pode continuar consultando sem conexão; verá um aviso de que os dados podem estar desatualizados. Para salvar alterações a conexão é necessária: se algo não salvar, espere ter sinal e tente de novo antes de dar como feito.",
            },
          },
        ],
      },
      {
        heading: { es: "Dudas", en: "Questions", pt: "Dúvidas" },
        blocks: [
          {
            text: {
              es: "Escríbenos a info@helpmapvzla.net. Si encuentras un dato equivocado publicado, avísanos aunque no lo hayas cargado tú: corregir rápido vale más que averiguar quién se equivocó.",
              en: "Write to info@helpmapvzla.net. If you find wrong data published, tell us even if you didn't upload it: fixing it fast matters more than finding out who got it wrong.",
              pt: "Escreva para info@helpmapvzla.net. Se você encontrar um dado errado publicado, avise mesmo que não tenha sido você a inseri-lo: corrigir rápido vale mais do que descobrir quem errou.",
            },
          },
        ],
      },
    ],
  },

  // ------------------------------------------------ Colabora, financia y despliega
  {
    slug: "colabora",
    title: { es: "Colabora, financia y despliega", en: "Collaborate, fund & deploy", pt: "Colabore, financie e implante" },
    intro: {
      es: "HelpMap ya está en línea y ayudando a reunir familias en Venezuela. Es una respuesta ciudadana, sin fines de lucro y de código abierto, construida para replicarse. Así puedes sumarte: con financiamiento, aporte en especie, desplegándola en tu país o como aliado.",
      en: "HelpMap is already live and helping reunite families in Venezuela. It's a non-profit, open-source citizen response, built to be replicated. Here's how you can join: with funding, in-kind support, deploying it in your country, or as an ally.",
      pt: "O HelpMap já está no ar e ajudando a reunir famílias na Venezuela. É uma resposta cidadã, sem fins lucrativos e de código aberto, construída para ser replicada. Veja como você pode participar: com financiamento, apoio em espécie, implantando-a no seu país ou como aliado.",
    },
    sections: [
      {
        heading: { es: "Por qué apoyar", en: "Why support it", pt: "Por que apoiar" },
        blocks: [
          {
            text: {
              es: "En una catástrofe, la primera necesidad es saber dónde está tu gente. HelpMap convierte información dispersa (hospitales, refugios, rescatistas, listas manuscritas) en un mapa verificado y buscable, en el teléfono, incluso sin buena señal. Es infraestructura cívica: la sostiene un equipo voluntario y la usan miles de familias.",
              en: "In a disaster, the first need is knowing where your people are. HelpMap turns scattered information (hospitals, shelters, rescuers, handwritten lists) into a verified, searchable map, on the phone, even on a weak connection. It's civic infrastructure: run by a volunteer team and used by thousands of families.",
              pt: "Em uma catástrofe, a primeira necessidade é saber onde está a sua gente. O HelpMap transforma informação dispersa (hospitais, abrigos, socorristas, listas manuscritas) em um mapa verificado e pesquisável, no celular, mesmo sem bom sinal. É infraestrutura cívica: sustentada por uma equipe voluntária e usada por milhares de famílias.",
            },
          },
        ],
      },
      {
        heading: { es: "Nuestro impacto hasta ahora", en: "Our impact so far", pt: "Nosso impacto até agora" },
        blocks: [
          {
            text: {
              es: "Construido por un equipo pequeño de voluntarios, en tiempo récord y con recursos mínimos, durante la respuesta al terremoto de junio de 2026. Cifras aproximadas y en crecimiento:",
              en: "Built by a small volunteer team, in record time and with minimal resources, during the response to the June 2026 earthquake. Approximate and growing figures:",
              pt: "Construído por uma equipe pequena de voluntários, em tempo recorde e com recursos mínimos, durante a resposta ao terremoto de junho de 2026. Números aproximados e em crescimento:",
            },
          },
          {
            bullets: [
              { es: "~12.000 registros de datos procesados por la plataforma.", en: "~12,000 data records processed by the platform.", pt: "~12.000 registros de dados processados pela plataforma." },
              { es: "~4.000 fichas de personas verificadas y depuradas en centros de salud.", en: "~4,000 people records verified and cleaned at health centres.", pt: "~4.000 fichas de pessoas verificadas e depuradas em centros de saúde." },
              { es: "~100 refugios y ~90 centros de acopio mapeados, con necesidades en vivo.", en: "~100 shelters and ~90 donation centres mapped, with live needs.", pt: "~100 abrigos e ~90 pontos de coleta mapeados, com necessidades ao vivo." },
              { es: "~50 voluntarios activos, en campo y en línea; ~200 usuarios diarios.", en: "~50 active volunteers, in the field and online; ~200 daily users.", pt: "~50 voluntários ativos, em campo e on-line; ~200 usuários diários." },
              { es: "Cobertura en medios nacionales: Venevisión (TV) y Líder (radio).", en: "National media coverage: Venevisión (TV) and Líder (radio).", pt: "Cobertura em mídia nacional: Venevisión (TV) e Líder (rádio)." },
            ],
          },
        ],
      },
      {
        heading: { es: "Cómo se sostiene: tres pilares", en: "How it's sustained: three pillars", pt: "Como se sustenta: três pilares" },
        blocks: [
          {
            text: {
              es: "Nunca cobramos a las personas vulnerables a las que servimos ni vendemos su información. Quienes financian la plataforma son quienes apoyan la misión, no quienes la necesitan. La sostenibilidad se apoya en tres pilares:",
              en: "We never charge the vulnerable people we serve, nor sell their information. Those who fund the platform are those who support the mission, not those who need it. Sustainability rests on three pillars:",
              pt: "Nunca cobramos das pessoas vulneráveis que atendemos nem vendemos as informações delas. Quem financia a plataforma é quem apoia a missão, não quem precisa dela. A sustentabilidade se apoia em três pilares:",
            },
          },
          {
            bullets: [
              { es: "Subvenciones y financiamiento institucional (fondos de impacto social, tecnología cívica y respuesta a desastres).", en: "Grants and institutional funding (social-impact, civic-tech and disaster-response funds).", pt: "Subvenções e financiamento institucional (fundos de impacto social, tecnologia cívica e resposta a desastres)." },
              { es: "Alianzas de responsabilidad social con el sector privado (patrocinio, aporte en especie, campañas conjuntas).", en: "Corporate social-responsibility partnerships (sponsorship, in-kind support, joint campaigns).", pt: "Parcerias de responsabilidade social com o setor privado (patrocínio, apoio em espécie, campanhas conjuntas)." },
              { es: "Marco de código abierto replicable (licencia MIT): desplegable en cualquier crisis o país, lo que abre financiamiento internacional.", en: "A replicable open-source framework (MIT licence): deployable in any crisis or country, which opens international funding.", pt: "Estrutura de código aberto replicável (licença MIT): implantável em qualquer crise ou país, o que abre financiamento internacional." },
            ],
          },
        ],
      },
      {
        heading: { es: "Financia y patrocina", en: "Fund & sponsor", pt: "Financie e patrocine" },
        blocks: [
          {
            text: {
              es: "Tu aporte sostiene y escala la operación. En concreto, el financiamiento cubre:",
              en: "Your support sustains and scales the operation. Concretely, funding covers:",
              pt: "Sua contribuição sustenta e amplia a operação. Concretamente, o financiamento cobre:",
            },
          },
          {
            bullets: [
              { es: "Infraestructura: servidores, base de datos, dominio y envíos.", en: "Infrastructure: servers, database, domain and messaging.", pt: "Infraestrutura: servidores, banco de dados, domínio e envios." },
              { es: "Verificación en campo: contactos y logística para confirmar cada dato.", en: "Field verification: contacts and logistics to confirm each record.", pt: "Verificação em campo: contatos e logística para confirmar cada dado." },
              { es: "Equipo y coordinación para mantener la respuesta activa 24/7.", en: "Team and coordination to keep the response active 24/7.", pt: "Equipe e coordenação para manter a resposta ativa 24/7." },
              { es: "Difusión para que las familias afectadas encuentren la herramienta.", en: "Outreach so affected families find the tool.", pt: "Divulgação para que as famílias afetadas encontrem a ferramenta." },
            ],
          },
          {
            text: {
              es: "Somos transparentes: sin fines de lucro, sin publicidad y sin venta de datos. El dinero va a la operación.",
              en: "We're transparent: non-profit, no ads and no data sales. Funds go to the operation.",
              pt: "Somos transparentes: sem fins lucrativos, sem publicidade e sem venda de dados. O dinheiro vai para a operação.",
            },
          },
        ],
      },
      {
        heading: { es: "Aporte en especie (sector privado)", en: "In-kind support (private sector)", pt: "Apoio em espécie (setor privado)" },
        blocks: [
          {
            text: {
              es: "Llamamos a las empresas a colaborar con esta acción cívica sin necesidad de un cheque:",
              en: "We call on companies to collaborate with this civic action without needing a cheque:",
              pt: "Convocamos as empresas a colaborar com esta ação cívica sem precisar de um cheque:",
            },
          },
          {
            bullets: [
              { es: "Conectividad y datos móviles para el equipo en campo.", en: "Connectivity and mobile data for the field team.", pt: "Conectividade e dados móveis para a equipe em campo." },
              { es: "Hosting, créditos de nube y herramientas técnicas.", en: "Hosting, cloud credits and technical tooling.", pt: "Hospedagem, créditos de nuvem e ferramentas técnicas." },
              { es: "Redes médicas, hospitalarias y logísticas para verificar y trasladar.", en: "Medical, hospital and logistics networks to verify and transfer.", pt: "Redes médicas, hospitalares e logísticas para verificar e transportar." },
              { es: "Difusión: medios, telecom y marcas que amplíen el alcance.", en: "Outreach: media, telecom and brands that amplify reach.", pt: "Divulgação: mídia, telecom e marcas que ampliem o alcance." },
            ],
          },
        ],
      },
      {
        heading: { es: "Despliega HelpMap en tu país o región", en: "Deploy HelpMap in your country or region", pt: "Implante o HelpMap no seu país ou região" },
        blocks: [
          {
            text: {
              es: "HelpMap está pensado para replicarse. La emergencia fue en Venezuela, pero la necesidad (reunir familias, coordinar ayuda, dar información veraz) es universal. Si tu gobierno, ONG u organización quiere desplegar una instancia ante una emergencia, hablemos: buscamos que montar una nueva sea cuestión de horas, no de semanas.",
              en: "HelpMap is built to be replicated. The emergency was in Venezuela, but the need (reuniting families, coordinating aid, giving truthful information) is universal. If your government, NGO or organization wants to deploy an instance in an emergency, let's talk: our goal is to make standing up a new one a matter of hours, not weeks.",
              pt: "O HelpMap foi pensado para ser replicado. A emergência foi na Venezuela, mas a necessidade (reunir famílias, coordenar ajuda, dar informação verdadeira) é universal. Se o seu governo, ONG ou organização quiser implantar uma instância diante de uma emergência, vamos conversar: queremos que montar uma nova seja questão de horas, não de semanas.",
            },
          },
        ],
      },
      {
        heading: { es: "Código abierto · licencia MIT", en: "Open source · MIT licence", pt: "Código aberto · licença MIT" },
        blocks: [
          {
            text: {
              es: "Todo el código de HelpMap es público y está publicado bajo licencia MIT, una de las más permisivas que existen: cualquiera puede leerlo, auditarlo, copiarlo, modificarlo y desplegarlo, incluso para su propia organización, sin pedirnos permiso ni pagar nada. Lo hacemos así por dos razones: una herramienta que maneja datos sensibles debe poder ser auditada por cualquiera, y en la próxima emergencia nadie debería empezar desde cero.",
              en: "All of HelpMap's code is public and released under the MIT licence, one of the most permissive there is: anyone can read it, audit it, copy it, modify it and deploy it, including for their own organization, without asking us or paying anything. We do it this way for two reasons: a tool that handles sensitive data should be auditable by anyone, and in the next emergency nobody should have to start from scratch.",
              pt: "Todo o código do HelpMap é público e está publicado sob licença MIT, uma das mais permissivas que existem: qualquer pessoa pode lê-lo, auditá-lo, copiá-lo, modificá-lo e implantá-lo, inclusive para a própria organização, sem nos pedir permissão nem pagar nada. Fazemos assim por duas razões: uma ferramenta que lida com dados sensíveis precisa poder ser auditada por qualquer um, e na próxima emergência ninguém deveria começar do zero.",
            },
          },
          {
            link: {
              href: "https://github.com/GiorgyArmani/helpmap-venezuela",
              label: { es: "Ver el código en GitHub", en: "View the code on GitHub", pt: "Ver o código no GitHub" },
            },
          },
        ],
      },
      {
        heading: { es: "Súmate como aliado o voluntario", en: "Join as an ally or volunteer", pt: "Junte-se como aliado ou voluntário" },
        blocks: [
          {
            text: {
              es: "Esta es acción cívica: los civiles dan su parte. Organizaciones y medios pueden ser aliados y multiplicadores; el personal de salud y rescate puede sumarse como voluntario verificado. Cada quien aporta desde donde está.",
              en: "This is civic action: civilians do their part. Organizations and media can be allies and multipliers; health and rescue staff can join as vetted volunteers. Everyone contributes from where they are.",
              pt: "Isto é ação cívica: os civis fazem a sua parte. Organizações e veículos de imprensa podem ser aliados e multiplicadores; profissionais de saúde e resgate podem entrar como voluntários verificados. Cada um contribui de onde está.",
            },
          },
        ],
      },
      {
        heading: { es: "Hablemos", en: "Let's talk", pt: "Vamos conversar" },
        blocks: [
          {
            bullets: [
              { es: "Escríbenos a info@helpmapvzla.net con el asunto \"Alianza\" o \"Financiamiento\".", en: "Write to info@helpmapvzla.net with the subject \"Partnership\" or \"Funding\".", pt: "Escreva para info@helpmapvzla.net com o assunto \"Aliança\" ou \"Financiamento\"." },
              { es: "Sitio: helpmapvzla.net · Instagram: @helpmapvzla", en: "Site: helpmapvzla.net · Instagram: @helpmapvzla", pt: "Site: helpmapvzla.net · Instagram: @helpmapvzla" },
              { es: "Por Tropical Sadness x Imágenes Nacionales. Un esfuerzo ciudadano.", en: "By Tropical Sadness x Imágenes Nacionales. A citizen effort.", pt: "Por Tropical Sadness x Imágenes Nacionales. Um esforço cidadão." },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------- Para prensa y aliados
  {
    slug: "prensa",
    title: { es: "Para prensa y aliados", en: "For press & partners", pt: "Para imprensa e aliados" },
    intro: {
      es: "Información para medios, organizaciones y aliados que quieran entender, citar o colaborar con HelpMap VE.",
      en: "Information for media, organizations and partners who want to understand, cite or collaborate with HelpMap VE.",
      pt: "Informação para veículos de imprensa, organizações e aliados que queiram entender, citar ou colaborar com o HelpMap VE.",
    },
    sections: [
      {
        heading: { es: "Qué es", en: "What it is", pt: "O que é" },
        blocks: [
          {
            text: {
              es: "Una plataforma abierta para localizar personas y ayuda en emergencias. Está en línea en helpmapvzla.net desde la respuesta al terremoto de junio de 2026, y ayuda a ubicar a personas ingresadas en hospitales o en refugios, y a encontrar refugios y centros de acopio, en Caracas (Distrito Capital), La Guaira, Miranda y estados ampliados. Es de código abierto (licencia MIT) y sin fines de lucro.",
              en: "An open platform to locate people and help in emergencies. It's live at helpmapvzla.net since the response to the June 2026 earthquake, helping locate people admitted to hospitals or sheltered, and to find shelters and donation centres, in Caracas (Distrito Capital), La Guaira, Miranda and expanded states. It's open-source (MIT licence) and non-profit.",
              pt: "Uma plataforma aberta para localizar pessoas e ajuda em emergências. Está no ar em helpmapvzla.net desde a resposta ao terremoto de junho de 2026 e ajuda a localizar pessoas internadas em hospitais ou abrigadas, e a encontrar abrigos e pontos de coleta, em Caracas (Distrito Capital), La Guaira, Miranda e estados ampliados. É de código aberto (licença MIT) e sem fins lucrativos.",
            },
          },
        ],
      },
      {
        heading: { es: "Quién lo construye", en: "Who builds it", pt: "Quem constrói" },
        blocks: [
          {
            text: {
              es: "Un equipo de tres desarrolladores voluntarios de Mérida, Venezuela (Tropical Sadness x Imágenes Nacionales), junto a una red de personal de salud, rescate y voluntariado civil. Es un esfuerzo ciudadano, sin fines de lucro.",
              en: "A team of three volunteer developers from Mérida, Venezuela (Tropical Sadness x Imágenes Nacionales), together with a network of health, rescue and civic-volunteer staff. It's a non-profit citizen effort.",
              pt: "Uma equipe de três desenvolvedores voluntários de Mérida, Venezuela (Tropical Sadness x Imágenes Nacionales), junto a uma rede de profissionais de saúde, resgate e voluntariado civil. É um esforço cidadão, sem fins lucrativos.",
            },
          },
        ],
      },
      {
        heading: { es: "Propiedad y autoría", en: "Ownership & authorship", pt: "Propriedade e autoria" },
        blocks: [
          {
            text: {
              es: "HelpMap VE fue creado y es propiedad de Jorge Luis Márquez Monsalve y Fernando Virgilio Marquina Benítez, autores y responsables de la solución digital. No existe una organización formal detrás: es un proyecto ciudadano sin fines de lucro, operado por sus autores junto a la red de voluntarios de Tropical Sadness x Imágenes Nacionales. El aviso de copyright de la licencia MIT del repositorio público los identifica como titulares.",
              en: "HelpMap VE was created by and is owned by Jorge Luis Márquez Monsalve and Fernando Virgilio Marquina Benítez, the authors and parties responsible for the digital solution. There is no formal organization behind it: it is a non-profit citizen project, run by its authors together with the Tropical Sadness x Imágenes Nacionales volunteer network. The copyright notice in the public repository's MIT licence identifies them as the rights holders.",
              pt: "O HelpMap VE foi criado por e pertence a Jorge Luis Márquez Monsalve e Fernando Virgilio Marquina Benítez, autores e responsáveis pela solução digital. Não existe uma organização formal por trás: é um projeto cidadão sem fins lucrativos, operado por seus autores junto à rede de voluntários da Tropical Sadness x Imágenes Nacionales. O aviso de copyright da licença MIT do repositório público os identifica como titulares.",
            },
          },
          {
            bullets: [
              { es: "Jorge Luis Márquez Monsalve, liderazgo técnico: infraestructura, modelo de datos, desarrollo full-stack y seguridad.", en: "Jorge Luis Márquez Monsalve, technical lead: infrastructure, data model, full-stack development and security.", pt: "Jorge Luis Márquez Monsalve, liderança técnica: infraestrutura, modelo de dados, desenvolvimento full-stack e segurança." },
              { es: "Fernando Virgilio Marquina Benítez, coordinación del proyecto: arquitectura de datos y automatización.", en: "Fernando Virgilio Marquina Benítez, project coordination: data architecture and automation.", pt: "Fernando Virgilio Marquina Benítez, coordenação do projeto: arquitetura de dados e automação." },
            ],
          },
          {
            links: [
              {
                href: "https://www.linkedin.com/in/jorge-luis-marquez-monsalve-9748a7135/",
                label: { es: "LinkedIn · Jorge Luis Márquez Monsalve", en: "LinkedIn · Jorge Luis Márquez Monsalve", pt: "LinkedIn · Jorge Luis Márquez Monsalve" },
              },
              {
                href: "https://www.linkedin.com/in/fernando-virgilio-marquina-benítez09996660/",
                label: { es: "LinkedIn · Fernando Virgilio Marquina Benítez", en: "LinkedIn · Fernando Virgilio Marquina Benítez", pt: "LinkedIn · Fernando Virgilio Marquina Benítez" },
              },
              {
                href: "https://github.com/nandoando",
                label: { es: "GitHub · Fernando Marquina", en: "GitHub · Fernando Marquina", pt: "GitHub · Fernando Marquina" },
              },
              {
                href: "https://github.com/GiorgyArmani/helpmap-venezuela/blob/master/LICENSE",
                label: { es: "Licencia y aviso de copyright (MIT)", en: "Licence & copyright notice (MIT)", pt: "Licença e aviso de copyright (MIT)" },
              },
            ],
          },
        ],
      },
      {
        heading: { es: "Impacto y reconocimiento", en: "Impact & recognition", pt: "Impacto e reconhecimento" },
        blocks: [
          {
            text: {
              es: "Construido en tiempo récord y con recursos mínimos durante la emergencia. Cifras aproximadas y en crecimiento:",
              en: "Built in record time and with minimal resources during the emergency. Approximate and growing figures:",
              pt: "Construído em tempo recorde e com recursos mínimos durante a emergência. Números aproximados e em crescimento:",
            },
          },
          {
            bullets: [
              { es: "~12.000 registros procesados y ~4.000 fichas verificadas en centros de salud.", en: "~12,000 records processed and ~4,000 records verified at health centres.", pt: "~12.000 registros processados e ~4.000 fichas verificadas em centros de saúde." },
              { es: "~100 refugios y ~90 centros de acopio mapeados con necesidades en vivo.", en: "~100 shelters and ~90 donation centres mapped with live needs.", pt: "~100 abrigos e ~90 pontos de coleta mapeados com necessidades ao vivo." },
              { es: "~50 voluntarios activos y ~200 usuarios diarios.", en: "~50 active volunteers and ~200 daily users.", pt: "~50 voluntários ativos e ~200 usuários diários." },
              { es: "Reseñado por medios nacionales: Venevisión (TV) y Líder (radio).", en: "Featured by national media: Venevisión (TV) and Líder (radio).", pt: "Destacado pela mídia nacional: Venevisión (TV) e Líder (rádio)." },
            ],
          },
        ],
      },
      {
        heading: { es: "Metodología", en: "Methodology", pt: "Metodologia" },
        blocks: [
          {
            text: {
              es: "Los datos se confirman en campo con contactos en centros de salud y se verifican manualmente antes de publicarse. Cada registro lleva una insignia de verificación.",
              en: "Data is confirmed in the field with contacts at health centres and verified manually before publishing. Each record carries a verification badge.",
              pt: "Os dados são confirmados em campo com contatos em centros de saúde e verificados manualmente antes de serem publicados. Cada registro leva um selo de verificação.",
            },
          },
        ],
      },
      {
        heading: { es: "Compromiso con la privacidad", en: "Privacy commitment", pt: "Compromisso com a privacidade" },
        blocks: [
          {
            text: {
              es: "No exponemos datos de menores ni direcciones de origen; no cobramos, no mostramos publicidad y no vendemos datos. Las búsquedas son privadas.",
              en: "We don't expose minors' data or home addresses; we don't charge, show ads or sell data. Searches are private.",
              pt: "Não expomos dados de menores nem endereços de origem; não cobramos, não exibimos publicidade e não vendemos dados. As buscas são privadas.",
            },
          },
        ],
      },
      {
        heading: { es: "Código abierto · licencia MIT", en: "Open source · MIT licence", pt: "Código aberto · licença MIT" },
        blocks: [
          {
            text: {
              es: "El código de la plataforma es público y está publicado bajo licencia MIT: puede leerse, auditarse, reutilizarse y desplegarse libremente, también por otras organizaciones y en otros países. Es parte del compromiso de transparencia: una herramienta que maneja datos sensibles debe poder ser revisada por cualquiera.",
              en: "The platform's code is public and released under the MIT licence: it can be read, audited, reused and deployed freely, including by other organizations and in other countries. It's part of our transparency commitment: a tool that handles sensitive data should be reviewable by anyone.",
              pt: "O código da plataforma é público e está publicado sob licença MIT: pode ser lido, auditado, reutilizado e implantado livremente, inclusive por outras organizações e em outros países. Faz parte do compromisso de transparência: uma ferramenta que lida com dados sensíveis precisa poder ser revisada por qualquer pessoa.",
            },
          },
          {
            link: {
              href: "https://github.com/GiorgyArmani/helpmap-venezuela",
              label: { es: "Ver el código en GitHub", en: "View the code on GitHub", pt: "Ver o código no GitHub" },
            },
          },
        ],
      },
      {
        heading: { es: "Cómo citar o colaborar", en: "How to cite or collaborate", pt: "Como citar ou colaborar" },
        blocks: [
          {
            bullets: [
              { es: "Sitio: helpmapvzla.net · Instagram: @helpmapvzla", en: "Site: helpmapvzla.net · Instagram: @helpmapvzla", pt: "Site: helpmapvzla.net · Instagram: @helpmapvzla" },
              { es: "Contacto: info@helpmapvzla.net", en: "Contact: info@helpmapvzla.net", pt: "Contato: info@helpmapvzla.net" },
              { es: "Código: github.com/GiorgyArmani/helpmap-venezuela (licencia MIT).", en: "Code: github.com/GiorgyArmani/helpmap-venezuela (MIT licence).", pt: "Código: github.com/GiorgyArmani/helpmap-venezuela (licença MIT)." },
            ],
          },
        ],
      },
    ],
  },
];

export const getDoc = (slug: string) => DOCS.find((d) => d.slug === slug);
