import { CONSENT_COPY, HACKATRAIN_WHEN, type VolunteerProfile } from "@enrailar/shared";

export const LOCALES = ["es", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string): value is Locale {
  switch (value) {
    case "es":
    case "en":
      return true;
    default:
      return false;
  }
}

export const SITE_URL = "https://enrailar.com";

export const REPO_URL = "https://github.com/sinequix/enrailar";

export const SINEQUIX_URL = "https://sinequix.com";

export const ARTICLE_URL = "https://x.com/tebayoso/status/2107894676426559739";

export const POST_SLUG = "fase-1";

/** Imagen OG compartida. Cada página la repite porque `openGraph` no se fusiona con el del layout. */
export const OG_IMAGE = { url: `${SITE_URL}/brand/og.png`, width: 1200, height: 630, alt: "Enrailar" } as const;

export const SYNTHETIC_IMAGE = {
  es: "Imagen sintética ilustrativa",
  en: "Illustrative synthetic image",
} as const;

export interface Station {
  title: string;
  when: string;
  body: string;
}

export interface Card {
  title: string;
  body: string;
}

interface Copy {
  title: string;
  description: string;
  tagline: string;
  skip: string;
  nav: {
    vision: string;
    phase: string;
    next: string;
    hackatrain: string;
    join: string;
    blog: string;
    news: string;
    menuOpen: string;
    menuClose: string;
  };
  phase: string;
  heroEyebrow: string;
  heroLede: string;
  ctaJoin: string;
  ctaBlog: string;
  heroFacts: Array<{ label: string; value: string }>;
  captionHero: string;
  captionRobot: string;
  captionStation: string;
  countdownLabel: string;
  countdownNote: string;
  visionEyebrow: string;
  visionHeading: string;
  visionTitle: string;
  vision: string[];
  principles: Card[];
  phaseEyebrow: string;
  phaseTitle: string;
  phaseBody: string[];
  phaseCards: Card[];
  nextEyebrow: string;
  nextTitle: string;
  nextLede: string;
  stations: Station[];
  hackatrainEyebrow: string;
  hackatrainTitle: string;
  hackatrain: string[];
  hackatrainPoints: string[];
  hackatrainCta: string;
  blogTitle: string;
  /** Título del documento (el H1 sigue siendo `blogTitle`). */
  blogMetaTitle: string;
  blogDeck: string;
  postTitle: string;
  postDeck: string;
  postSource: string;
  participate: string;
  joinLede: string;
  /** "{email}" es la casilla pública. */
  joinMail: string;
  formHint: string;
  consent: string;
  email: string;
  name: string;
  city: string;
  region: string;
  profile: string;
  profilePlaceholder: string;
  profiles: Record<VolunteerProfile, string>;
  howHelp: string;
  link: string;
  message: string;
  intent: string;
  intents: {
    hackatrain: string;
    ciudad: string;
    colaborar: string;
    donar: string;
    equipo: string;
    boletin: string;
  };
  send: string;
  sending: string;
  accepted: string;
  acceptedNewsletter: string;
  alreadyTitle: string;
  alreadyIntents: string;
  alreadyNewsletter: string;
  alreadyAgain: string;
  rejected: string;
  errors: {
    intents: string;
    email: string;
    name: string;
    city: string;
    region: string;
    profile: string;
    howHelp: string;
    link: string;
    message: string;
    consent: string;
    turnstileToken: string;
  };
  turnstileMissing: string;
  turnstileLoading: string;
  turnstileFailed: string;
  turnstileRetry: string;
  account: {
    signIn: string;
    signUp: string;
    password: string;
    passwordAgain: string;
    submitSignIn: string;
    submitSignUp: string;
    forgot: string;
    verifyTitle: string;
    verifyBody: string;
    verifyAction: string;
    recoverTitle: string;
    recoverSend: string;
    recoverChoose: string;
    sent: string;
    sentRecover: string;
    verified: string;
    recovered: string;
    unverified: string;
    resend: string;
    securityTitle: string;
    passkey: string;
    passkeyAdd: string;
    totp: string;
    totpOn: string;
    totpOff: string;
    confirm: string;
    backup: string;
    secretHint: string;
    code: string;
    sessions: string;
    revoke: string;
    signedOut: string;
    mismatch: string;
    failed: string;
    meta: {
      crear: { title: string; description: string };
      ingresar: { title: string; description: string };
      recuperar: { title: string; description: string };
      verificar: { title: string; description: string };
      seguridad: { title: string; description: string };
    };
  };
  app: {
    home: string;
    profile: string;
    security: string;
    admin: string;
    nav: string;
    intents: string;
    intentsEmpty: string;
    news: string;
    users: string;
    submissions: string;
    subscribers: string;
    audit: string;
    empty: string;
    ban: string;
    makeAdmin: string;
    makeUser: string;
    forbidden: string;
    banned: string;
    twoFactor: string;
  };
  language: string;
  footer: {
    about: string;
    contact: string;
    mailboxes: string;
    project: string;
    code: string;
    license: string;
    /** "© {year} Sinequix. …" — el año se sustituye al renderizar. */
    copyright: string;
    /** La marca va en "{sinequix}" y es el único texto del enlace. */
    venture: string;
  };
}

export const COPY: Record<Locale, Copy> = {
  es: {
    title: "Enrailar · Recuperar los trenes de Argentina",
    description: `Recuperar los trenes de Argentina. Fase 1: monitoreo. Hackatrain en ${HACKATRAIN_WHEN.es}.`,
    tagline: "Primero ver, después mover.",
    skip: "Ir al contenido",
    nav: {
      vision: "Visión",
      phase: "Fase 1",
      next: "Qué viene",
      hackatrain: "Hackatrain",
      join: "Sumate",
      blog: "Bitácora",
      news: "Noticias",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
    },
    phase: "Fase 1 · monitoreo",
    heroEyebrow: "Proyecto abierto · Fase 1: monitoreo",
    heroLede:
      "Enrailar es un proyecto abierto para recuperar los trenes de Argentina. Empieza por saber qué hay: un mapa vivo de la red, gente en el terreno y prototipos de inspección. El primer lugar donde miramos es Tandil.",
    ctaJoin: "Sumate al proyecto",
    ctaBlog: "Leer la bitácora",
    heroFacts: [
      { label: "Fase actual", value: "Monitoreo" },
      { label: "Primer corredor", value: "Tandil" },
      { label: "Lanzamiento", value: `Hackatrain, ${HACKATRAIN_WHEN.es}` },
      { label: "Código", value: "Apache-2.0" },
    ],
    captionHero: "Vía en la pampa",
    captionRobot: "Prototipo de inspección",
    captionStation: "Estación con casilleros",
    countdownLabel: "Hackatrain",
    countdownNote: `El anuncio no fija un día. La referencia es ${HACKATRAIN_WHEN.es}. La cuenta regresiva aparece cuando haya una fecha.`,
    visionEyebrow: "Visión",
    visionHeading: "Trenes que vuelvan a servir",
    visionTitle: "Una red que se pueda volver a usar",
    vision: [
      "Enrailar es un proyecto abierto para recuperar los trenes de Argentina y, más adelante, una empresa de tecnología ferroviaria: investigación, gestión, mantenimiento y explotación de infraestructura y material rodante.",
      "En el horizonte hay robots y drones de inspección, trenes autónomos, software para coordinar la operación y energía renovable en el corredor. El primer lugar donde miramos es Tandil.",
      "La organización que imaginamos reúne técnicos, trabajadores ferroviarios, municipios, comercios y usuarios. Los presupuestos, las propuestas y el avance se publican. Quienes operan y quienes firman una decisión de seguridad siguen siendo personas identificables.",
    ],
    principles: [
      { title: "Abierto", body: "Código, datos y protocolos públicos, con licencia Apache-2.0." },
      { title: "Cooperativo", body: "Técnicos, ferroviarios, municipios, comercios y usuarios en la misma mesa." },
      { title: "Transparente", body: "Presupuestos, propuestas y avances se publican a medida que existen." },
      { title: "Responsable", body: "Quien opera y quien firma una decisión de seguridad es una persona identificable." },
    ],
    phaseEyebrow: "Fase 1 · monitoreo",
    phaseTitle: "Primero, saber qué hay",
    phaseBody: [
      "La fase 1 es monitoreo. Un mapa vivo de estaciones, playones, vías, puentes, túneles, desvíos, pasos a nivel y señalización, con lugar, fotos, fecha, estado y qué haría falta para que vuelva a servir.",
      "Parte de ese mapa lo arma la gente de cada pueblo, con un protocolo común y revisión técnica. La otra parte la recorren prototipos: robots sobre la vía y drones en el aire, con energía solar y enlace donde el corredor no llega de otra forma.",
    ],
    phaseCards: [
      {
        title: "Mapa vivo",
        body:
          "Cada elemento de la red con ubicación, fotos, fecha de inspección, estado y una estimación de qué necesita para volver a funcionar. También quién administra el tramo y qué trocha tiene.",
      },
      {
        title: "Gente en el terreno",
        body:
          "Vecinos de cada ciudad y pueblo relevan con un protocolo común. Cada registro pasa por revisión técnica antes de entrar al mapa.",
      },
      {
        title: "Robots y drones",
        body:
          "Prototipos sobre la vía y en el aire, con baterías, apoyo solar y enlace satelital donde no llega la cobertura. Empiezan en recorridos cortos y se contrastan con una inspección profesional.",
      },
    ],
    nextEyebrow: "Después del mapa",
    nextTitle: "Qué viene",
    nextLede: "Una línea, no una promesa. Cada estación se abre cuando la anterior se puede medir.",
    stations: [
      {
        title: "Inspección como servicio",
        when: "Primer producto",
        body: "Auditoría de vía y seguimiento del mantenimiento, en Argentina y América Latina. Cada intervención queda escrita: el defecto, la obra y la capacidad que se recupera.",
      },
      {
        title: "Última milla por estaciones",
        when: "Primer corredor",
        body: "Depósitos regionales y estaciones usadas como centros chicos de logística. El primer mercado es la paquetería, con repartidores locales que completan la entrega.",
      },
      {
        title: "Trenes taquilla",
        when: "Piloto",
        body: "Formaciones con módulos y casilleros. Retiro con un código y módulos que se cambian en el andén para que el tren no tenga que esperar.",
      },
      {
        title: "Escenarios de carga",
        when: "Estudio",
        body: "Por tonelaje y velocidad: de paquetería y repuestos a contenedores y carga pesada, donde la infraestructura ya aguante. Para estudiar, no para prometer.",
      },
      {
        title: "Conexión con Chile",
        when: "Estudio regional",
        body: "Una conexión trasandina pide estudio propio: trazado histórico y alternativas, pendientes, túneles, trochas, clima, aduanas, demanda y financiamiento.",
      },
    ],
    hackatrainEyebrow: "Lanzamiento público",
    hackatrainTitle: `Hackatrain, ${HACKATRAIN_WHEN.es}`,
    hackatrain: [
      "El lanzamiento público es el primer Hackatrain, un hackathon abierto de tecnología ferroviaria. Hasta entonces el trabajo visible es el mapa, un prototipo de inspección y un corredor comercial que se pueda medir.",
    ],
    hackatrainPoints: [
      "Abierto: software, hardware, operación y relevamiento.",
      "Equipos mixtos, con gente del ferrocarril en la mesa.",
      "Lo que se construye se publica con el resto del proyecto.",
    ],
    hackatrainCta: "Preinscribirme",
    blogTitle: "Bitácora",
    blogMetaTitle: "Bitácora de Enrailar · Notas de trabajo del proyecto",
    blogDeck: "Notas de trabajo del proyecto. Lo que se decide, lo que se mide y lo que todavía no se sabe.",
    postTitle: "Recuperar los trenes empieza por verlos",
    postDeck: "Mapa, inspección y un corredor que funcione. El texto de origen está en X.",
    postSource: "Texto de origen",
    participate: "Sumate",
    joinLede: "Una sola ficha. Marcá lo que querés hacer. La lee una persona del proyecto.",
    joinMail: "También podés escribir a {email}.",
    formHint: "Podés elegir más de una opción. Hace falta la ciudad o la región.",
    consent: CONSENT_COPY,
    email: "Correo",
    name: "Nombre",
    city: "Ciudad",
    region: "Región o país",
    profile: "Perfil",
    profilePlaceholder: "Elegí un perfil",
    profiles: {
      ingenieria: "Ingeniería",
      ferroviario: "Ferroviario",
      vecino: "Vecino o investigador",
      institucional: "Contacto institucional",
      carga: "Empresa o carga",
      dev: "Dev",
    },
    howHelp: "Cómo querés ayudar",
    link: "LinkedIn o web (opcional)",
    message: "Mensaje (opcional)",
    intent: "Quiero…",
    intents: {
      hackatrain: "Preinscribirme al Hackatrain",
      ciudad: "Relevar en mi ciudad",
      colaborar: "Colaborar",
      donar: "Donar",
      equipo: "Sumarme al equipo",
      boletin: "Recibir el boletín",
    },
    send: "Enviar",
    sending: "Enviando…",
    accepted: "Recibimos la solicitud.",
    acceptedNewsletter: "Recibimos la solicitud. Si pediste el boletín, te llega un correo para confirmarlo.",
    alreadyTitle: "Ya te anotaste. Pronto nos vamos a contactar.",
    alreadyIntents: "Elegiste",
    alreadyNewsletter: "Revisá el correo para confirmar el boletín.",
    alreadyAgain: "Enviar otro mensaje",
    rejected: "No se pudo enviar. Revisá los campos.",
    errors: {
      intents: "Elegí al menos una opción.",
      email: "El correo es obligatorio y tiene que ser válido.",
      name: "El nombre es obligatorio.",
      city: "Indicá la ciudad o la región.",
      region: "La región o el país es demasiado largo.",
      profile: "Elegí un perfil.",
      howHelp: "Contanos cómo querés ayudar.",
      link: "Revisá el enlace: pegá uno solo, por ejemplo linkedin.com/in/tu-perfil.",
      message: "El mensaje es demasiado largo.",
      consent: "Hace falta el consentimiento para tratar los datos según la Ley 25.326.",
      turnstileToken: "Falta la verificación.",
    },
    turnstileMissing: "Falta la clave pública de Turnstile en este entorno.",
    turnstileLoading: "Cargando la verificación…",
    turnstileFailed: "No se pudo verificar. Reintentá.",
    turnstileRetry: "Reintentar la verificación",
    account: {
      signIn: "Ingresar",
      signUp: "Crear cuenta",
      password: "Contraseña",
      passwordAgain: "Repetir contraseña",
      submitSignIn: "Ingresar",
      submitSignUp: "Crear cuenta",
      forgot: "Olvidé la contraseña",
      verifyTitle: "Verificá tu correo",
      verifyBody: "El enlace confirma la cuenta. Vence en una hora y se usa una sola vez. Si no llegó, pedí otro desde el ingreso.",
      verifyAction: "Verificar",
      recoverTitle: "Recuperar el acceso",
      recoverSend: "Enviar el enlace",
      recoverChoose: "Guardar contraseña",
      sent: "Te enviamos un correo para verificar la cuenta. El enlace vence en una hora y se usa una sola vez.",
      sentRecover: "Si hay una cuenta con ese correo, llega un enlace. Vence en una hora y se usa una sola vez.",
      verified: "Correo verificado. Ya podés ingresar.",
      recovered: "Contraseña guardada. Ya podés ingresar.",
      unverified: "Falta verificar el correo.",
      resend: "Reenviar el correo",
      securityTitle: "Seguridad",
      passkey: "Passkeys",
      passkeyAdd: "Agregar passkey",
      totp: "Código de un solo uso",
      totpOn: "Activar",
      totpOff: "Desactivar",
      confirm: "Confirmar",
      backup: "Códigos de respaldo",
      secretHint: "Clave para la app de códigos",
      code: "Código",
      sessions: "Sesiones activas",
      revoke: "Revocar",
      signedOut: "Entrá para ver las sesiones, las passkeys y el segundo factor.",
      mismatch: "Las contraseñas no coinciden.",
      failed: "No se pudo completar. Revisá los datos.",
      meta: {
        crear: {
          title: "Crear una cuenta de Enrailar · Acceso al proyecto",
          description: "Página para crear una cuenta en Enrailar, la iniciativa de Sinequix para recuperar los trenes de Argentina.",
        },
        ingresar: {
          title: "Ingresar a Enrailar · Acceso a tu cuenta",
          description: "Página para ingresar a una cuenta de Enrailar, la iniciativa de Sinequix para recuperar los trenes de Argentina.",
        },
        recuperar: {
          title: "Recuperar el acceso a una cuenta de Enrailar",
          description: "Página para recuperar el acceso a una cuenta de Enrailar con un enlace enviado al correo.",
        },
        verificar: {
          title: "Verificá tu correo de una cuenta de Enrailar",
          description: "Página para confirmar una cuenta de Enrailar con el enlace de verificación enviado al correo.",
        },
        seguridad: {
          title: "Seguridad de la cuenta de Enrailar · Acceso",
          description: "Página para administrar el acceso a una cuenta de Enrailar: passkeys, segundo factor y sesiones.",
        },
      },
    },
    app: {
      home: "Inicio",
      profile: "Perfil",
      security: "Seguridad",
      admin: "Administración",
      nav: "Cuenta",
      intents: "Intenciones de Sumate",
      intentsEmpty: "Todavía no hay una ficha de Sumate con este correo.",
      news: "Novedades",
      users: "Usuarios",
      submissions: "Fichas de Sumate",
      subscribers: "Suscriptores",
      audit: "Auditoría",
      empty: "Nada para mostrar.",
      ban: "Banear",
      makeAdmin: "Hacer admin",
      makeUser: "Hacer user",
      forbidden: "No tenés acceso.",
      banned: "Baneada",
      twoFactor: "2FA",
    },
    language: "Idioma",
    footer: {
      about: "Enrailar es una iniciativa de Sinequix para recuperar los trenes de Argentina. Proyecto abierto, con código Apache-2.0.",
      contact: "Contacto",
      mailboxes: "Casillas",
      project: "Proyecto",
      code: "Código en GitHub",
      license: "Licencia Apache-2.0",
      copyright: "© {year} Sinequix. Todos los derechos reservados.",
      venture: "Un proyecto de {sinequix}",
    },
  },
  en: {
    title: "Enrailar · Restoring Argentina's railways",
    description: `Restoring Argentina's railways. Phase 1 is monitoring. Hackatrain is in ${HACKATRAIN_WHEN.en}.`,
    tagline: "See first, then move.",
    skip: "Skip to content",
    nav: {
      vision: "Vision",
      phase: "Phase 1",
      next: "What's next",
      hackatrain: "Hackatrain",
      join: "Join",
      blog: "Log",
      news: "News",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    phase: "Phase 1 · monitoring",
    heroEyebrow: "Open project · Phase 1: monitoring",
    heroLede:
      "Enrailar is an open project to restore Argentina's railways. It starts by knowing what is there: a living map of the network, people on the ground and inspection prototypes. The first place we look is Tandil.",
    ctaJoin: "Join the project",
    ctaBlog: "Read the log",
    heroFacts: [
      { label: "Current phase", value: "Monitoring" },
      { label: "First corridor", value: "Tandil" },
      { label: "Launch", value: `Hackatrain, ${HACKATRAIN_WHEN.en}` },
      { label: "Code", value: "Apache-2.0" },
    ],
    captionHero: "Track across the pampa",
    captionRobot: "Inspection prototype",
    captionStation: "Station with lockers",
    countdownLabel: "Hackatrain",
    countdownNote: `The announcement does not name a day. The reference is ${HACKATRAIN_WHEN.en}. The countdown appears when a date is set.`,
    visionEyebrow: "Vision",
    visionHeading: "Trains that serve again",
    visionTitle: "A network that can be used again",
    vision: [
      "Enrailar is an open project to restore Argentina's railways and, later, a railway technology company: research, management, maintenance and operation of infrastructure and rolling stock.",
      "Further out are inspection robots and drones, autonomous trains, software that coordinates the operation, and renewable power on the corridor. The first place we look is Tandil.",
      "The organization we have in mind brings together technicians, railway workers, municipalities, businesses and users. Budgets, proposals and progress are published. The people who operate, and the people who sign a safety decision, stay identifiable.",
    ],
    principles: [
      { title: "Open", body: "Public code, data and protocols, under the Apache-2.0 license." },
      { title: "Cooperative", body: "Technicians, railway workers, municipalities, businesses and users at the same table." },
      { title: "Transparent", body: "Budgets, proposals and progress are published as they exist." },
      { title: "Accountable", body: "Whoever operates, and whoever signs a safety decision, is an identifiable person." },
    ],
    phaseEyebrow: "Phase 1 · monitoring",
    phaseTitle: "First, see what is there",
    phaseBody: [
      "Phase 1 is monitoring. A living map of stations, yards, track, bridges, tunnels, sidings, level crossings and signaling, with place, photos, date, condition and what it would take to be useful again.",
      "People in each town build part of that map, under a shared protocol and a technical review. Prototypes cover the rest: robots on the track and drones overhead, with solar power and a link where the corridor has no other one.",
    ],
    phaseCards: [
      {
        title: "Living map",
        body:
          "Every element of the network with a place, photos, inspection date, condition and an estimate of what it needs to work again. Also who runs the section and what gauge it is.",
      },
      {
        title: "People on the ground",
        body:
          "Residents of each city and town survey under a shared protocol. Every record goes through technical review before it enters the map.",
      },
      {
        title: "Robots and drones",
        body:
          "Prototypes on the track and in the air, with batteries, solar support and a satellite link where there is no coverage. They start on short runs and are checked against a professional inspection.",
      },
    ],
    nextEyebrow: "After the map",
    nextTitle: "What's next",
    nextLede: "A line, not a promise. Each station opens when the previous one can be measured.",
    stations: [
      {
        title: "Inspection as a service",
        when: "First product",
        body: "Track audits and maintenance tracking, in Argentina and across Latin America. Each intervention is written down: the defect, the work and the capacity that comes back.",
      },
      {
        title: "Last mile through stations",
        when: "First corridor",
        body: "Regional depots and stations used as small logistics rooms. The first market is parcels, with local couriers finishing the delivery.",
      },
      {
        title: "Locker trains",
        when: "Pilot",
        body: "Consists with modules and lockers. Pickup with a code, and modules that swap on the platform so the train does not have to wait.",
      },
      {
        title: "Freight scenarios",
        when: "Study",
        body: "By tonnage and speed: from parcels and parts to containers and heavy goods, where the infrastructure can already carry them. For study, not as a promise.",
      },
      {
        title: "Connection with Chile",
        when: "Regional study",
        body: "A trans-Andean connection needs its own study: the historic alignment and alternatives, grades, tunnels, gauges, weather, customs, demand and financing.",
      },
    ],
    hackatrainEyebrow: "Public launch",
    hackatrainTitle: `Hackatrain, ${HACKATRAIN_WHEN.en}`,
    hackatrain: [
      "The public launch is the first Hackatrain, an open hackathon for railway technology. Until then the visible work is the map, an inspection prototype and a commercial corridor we can measure.",
    ],
    hackatrainPoints: [
      "Open: software, hardware, operations and field survey.",
      "Mixed teams, with railway people at the table.",
      "What gets built is published with the rest of the project.",
    ],
    hackatrainCta: "Pre-register",
    blogTitle: "Log",
    blogMetaTitle: "Enrailar project log · Working notes from the project",
    blogDeck: "Working notes from the project. What gets decided, what gets measured, and what is still unknown.",
    postTitle: "Restoring the railways starts by seeing them",
    postDeck: "A map, an inspection, and a corridor that works. The source note is on X.",
    postSource: "Source note",
    participate: "Join",
    joinLede: "One form. Mark what you want to do. A person from the project reads it.",
    joinMail: "You can also write to {email}.",
    formHint: "You can choose more than one. A city or a region is required.",
    consent:
      "I agree that Enrailar may process my email and the rest of this data under Law 25.326 to answer this request and, if I subscribe, send me updates. I can ask for access, correction or deletion.",
    email: "Email",
    name: "Name",
    city: "City",
    region: "Region or country",
    profile: "Profile",
    profilePlaceholder: "Choose a profile",
    profiles: {
      ingenieria: "Engineering",
      ferroviario: "Railway worker",
      vecino: "Neighbor or researcher",
      institucional: "Institutional contact",
      carga: "Business or freight",
      dev: "Dev",
    },
    howHelp: "How do you want to help",
    link: "LinkedIn or website (optional)",
    message: "Message (optional)",
    intent: "I want to…",
    intents: {
      hackatrain: "Pre-register for the Hackatrain",
      ciudad: "Survey in my city",
      colaborar: "Collaborate",
      donar: "Donate",
      equipo: "Join the team",
      boletin: "Get the newsletter",
    },
    send: "Send",
    sending: "Sending…",
    accepted: "We received the request.",
    acceptedNewsletter: "We received the request. If you asked for the newsletter, a message arrives to confirm it.",
    alreadyTitle: "You're already signed up. We'll be in touch soon.",
    alreadyIntents: "You chose",
    alreadyNewsletter: "Check your inbox to confirm the newsletter.",
    alreadyAgain: "Send another message",
    rejected: "Could not send. Check the fields.",
    errors: {
      intents: "Choose at least one option.",
      email: "Email is required and has to be valid.",
      name: "Name is required.",
      city: "Add a city or a region.",
      region: "The region or country is too long.",
      profile: "Choose a profile.",
      howHelp: "Tell us how you want to help.",
      link: "Check the link: paste just one, for example linkedin.com/in/your-profile.",
      message: "The message is too long.",
      consent: "Consent is required to process this data under Law 25.326.",
      turnstileToken: "Verification is missing.",
    },
    turnstileMissing: "This environment has no Turnstile site key.",
    turnstileLoading: "Loading verification…",
    turnstileFailed: "Verification failed. Try again.",
    turnstileRetry: "Retry verification",
    account: {
      signIn: "Sign in",
      signUp: "Create account",
      password: "Password",
      passwordAgain: "Repeat password",
      submitSignIn: "Sign in",
      submitSignUp: "Create account",
      forgot: "Forgot password",
      verifyTitle: "Verify your email",
      verifyBody: "The link confirms the account. It expires in one hour and works only once. If it did not arrive, ask for another from sign in.",
      verifyAction: "Verify",
      recoverTitle: "Recover access",
      recoverSend: "Send the link",
      recoverChoose: "Save password",
      sent: "We sent an email to verify the account. The link expires in one hour and works only once.",
      sentRecover: "If an account uses that email, a link is on the way. It expires in one hour and works only once.",
      verified: "Email verified. You can sign in.",
      recovered: "Password saved. You can sign in.",
      unverified: "The email still needs verification.",
      resend: "Send the email again",
      securityTitle: "Security",
      passkey: "Passkeys",
      passkeyAdd: "Add passkey",
      totp: "One-time code",
      totpOn: "Turn on",
      totpOff: "Turn off",
      confirm: "Confirm",
      backup: "Backup codes",
      secretHint: "Key for the code app",
      code: "Code",
      sessions: "Active sessions",
      revoke: "Revoke",
      signedOut: "Sign in to see sessions, passkeys and the second factor.",
      mismatch: "The passwords do not match.",
      failed: "Could not finish. Check the fields.",
      meta: {
        crear: {
          title: "Create an Enrailar account · Project access",
          description: "Page to create an Enrailar account, a Sinequix initiative to restore Argentina's railways.",
        },
        ingresar: {
          title: "Sign in to Enrailar · Account access",
          description: "Page to sign in to an Enrailar account, a Sinequix initiative to restore Argentina's railways.",
        },
        recuperar: {
          title: "Recover access to an Enrailar account",
          description: "Page to recover access to an Enrailar account with a link sent to your email.",
        },
        verificar: {
          title: "Verify your email for an Enrailar account",
          description: "Page to confirm an Enrailar account with the verification link sent to your email.",
        },
        seguridad: {
          title: "Enrailar account security · Access settings",
          description: "Page to manage access to an Enrailar account: passkeys, two-factor authentication and sessions.",
        },
      },
    },
    app: {
      home: "Home",
      profile: "Profile",
      security: "Security",
      admin: "Administration",
      nav: "Account",
      intents: "Sumate intents",
      intentsEmpty: "There is no Sumate form for this email yet.",
      news: "News",
      users: "Users",
      submissions: "Sumate forms",
      subscribers: "Subscribers",
      audit: "Audit log",
      empty: "Nothing to show.",
      ban: "Ban",
      makeAdmin: "Make admin",
      makeUser: "Make user",
      forbidden: "You do not have access.",
      banned: "Banned",
      twoFactor: "2FA",
    },
    language: "Language",
    footer: {
      about: "Enrailar is a Sinequix initiative to restore Argentina's railways. An open project, with Apache-2.0 code.",
      contact: "Contact",
      mailboxes: "Mailboxes",
      project: "Project",
      code: "Code on GitHub",
      license: "Apache-2.0 license",
      copyright: "© {year} Sinequix. All rights reserved.",
      venture: "A {sinequix} venture",
    },
  },
};
