/* Todos los textos visibles, en inglés y español.
   La pestaña EN/ES de arriba cambia el idioma sin recargar. */
var TEXT = {
  en: {
    loaderAria: "Enter the portfolio",
    loaderTag: "Access · Professional console",
    loaderHint: "LOADING SIGNAL · TAP TO ENTER",
    navAria: "Chapters",
    navConsole: "Console", navMethod: "Method", navProjects: "Projects",
    navSpecialties: "Specialties", navContact: "Contact",
    signalActive: "Signal active",
    heroText: "I build websites and internal tools, set up AI agents to take over repetitive work, and use data to compare suppliers, prices and risks before a decision is made. Behind the <b>technology</b> there are years of <b>international sourcing and security operations</b>, and that is what keeps the work practical.",
    viewProjects: "View projects →", contactBtn: "Contact",
    specDigital: "Specialties · Digital",
    spec1t: "Web development", spec1s: "Sites, dashboards and internal tools, from first sketch to maintenance.",
    spec2t: "AI agents & automation", spec2s: "Agents that research, draft, classify and follow up on routine work.",
    spec3t: "Data & business intelligence", spec3s: "Excel and Power BI reports that show where the money is going.",
    objectives: "Objectives",
    obj1: "Build tools the operation will actually use every day.",
    obj2: "Hand the repetitive work to AI agents, with a person checking the result.",
    obj3: "Put the numbers in front of whoever decides, in plain language.",
    obj4: "Buy better: lower total cost without putting supply at risk.",
    specOperations: "Specialties · Operations",
    spec4t: "International sourcing & supply chain", spec4s: "Supplier search, negotiation and total landed cost, not just unit price.",
    spec5t: "Cybersecurity & risk", spec5s: "Awareness, access control and spotting threats before they become incidents.",
    spec6t: "Physical security & military operations", spec6s: "Operational planning and security work carried out in the field.",
    toolsTitle: "Tools & techniques",
    tool1t: "Research", tool1s: "Market & suppliers",
    tool2t: "AI agents", tool2s: "Workflows & automation",
    tool3t: "Data analysis", tool3s: "Reports & indicators",
    tool4t: "Supply chain", tool4s: "Sourcing & negotiation",
    tool5t: "Cybersecurity", tool5s: "Risk & prevention",
    tool6t: "Operational security", tool6s: "Planning & control",
    results: "Results & impact",
    res1: "Hours back from tasks nobody should do by hand.",
    res2: "Decisions with the numbers on the table.",
    res3: "Suppliers compared on total cost, not promises.",
    res4: "Risks flagged early, while they are still cheap to fix.",
    globeAria: "Interactive 3D world map. Drag to rotate it.",
    hudScopeLabel: "Scope", scopeValue: "Worldwide",
    hudNetwork: "Operations network", nodes: "nodes",
    hudCapacity: "Information capacity", hudSignal: "Global signal",
    chip1: "Discover", chip2: "Analyze", chip3: "Build",
    chip4: "Optimize", chip5: "Monitor",
    ioCaption: "Data <b>→</b> Decisions",
    dragHint: "← Drag the globe →",
    stackTitle: "Stack",
    stack1: "Web development", stack2: "AI agents", stack3: "Automation",
    stack5: "Global sourcing", stack6: "Risk management",
    scrollCue: "Scroll to continue ↓",
    methodTag: "Chapter 02 · Method",
    methodTitle: 'Working <span class="thin">method</span>',
    methodLead: "The same five phases in every project, the way a generative model works: a lot of messy information goes in, one clear decision comes out. I use it to build software, automate a process, read a market or fix a supply chain. Drag the orbit to move between phases.",
    bhSceneAria: "Orbital animation of the active working-method phase",
    stageAria: "Working method phases orbiting a black hole. Drag left or right to change phase, or use the arrow keys.",
    swipeHint: "← Drag the orbit →",
    replay: "↻ Replay animation",
    phase: "Phase", workingMethod: "Working method",
    projectsTag: "Chapter 03 · Operations",
    projectsTitle: 'Projects <span class="thin">in progress</span>',
    projectsLead: "Two systems I am building right now. The first compares raw-material suppliers; the second turns listing photos into a tour a buyer can swipe through. Both open here, so you can try them instead of just reading about them.",
    liveScene: "Interactive demo",
    stageNow: "Stage", stageNext: "Next step",
    openExperience: "Open the supply chain →",
    openExperience2: "Open the property tour →",
    openExperienceTitle: "Open experience",
    specialtiesTag: "Chapter 04 · Specialties",
    specialtiesTitle: 'Six areas, <span class="thin">one profile</span>',
    specialtiesLead: "Six areas that usually sit in different departments. In my case they come from the same career, which is why the projects above mix code, purchasing and security without forcing it.",
    contactTag: "Chapter 05 · Contact",
    contactTitle: 'Open a <span class="thin">secure</span> channel<span class="accent">.</span>',
    contactLead: "I am open to work in technology, AI and business operations, anywhere in the world. If your team needs someone who can build the tool and also understands the operation behind it, write to me.",
    expTag: "OP-01 · Experience in progress",
    expTitle: 'Raw materials <span class="thin">intelligence</span>',
    expIntro: "The system follows a raw material from the supplier to the plant. In the pilot case it is coffee filter paper, and at each link it records what actually decides the purchase: price, quality, lead time and risk.",
    closeAria: "Close experience",
    chainAria: "Supply chain animation: suppliers, raw material, transport, plant and report",
    link1: "Link 01", node1name: "Suppliers",
    node1text: "Manufacturers, distributors and B2B marketplaces across the network.",
    node1chip: "Scan · price & minimum quantity",
    link2: "Link 02", node2name: "Raw material",
    node2text: "Coffee filter paper: grammage, format and food-grade quality.",
    node2chip: "Quality · specifications",
    link3: "Link 03", node3name: "Transport",
    node3text: "Route and freight from each supplier to the buying plant.",
    node3chip: "Delivery · lead time & freight cost",
    link4: "Link 04", node4name: "Plant",
    node4text: "The factory receives the input and keeps production running.",
    node4chip: "Total landed cost at plant",
    link5: "Link 05", node5name: "Report",
    node5text: "Supplier ranking and purchase recommendation, with the reasoning behind it.",
    node5chip: "Decision · with the numbers",
    chainStart: "Preparing chain scan…",
    reportTitle: "Comparative report ready",
    reportText: "Each supplier is scored on price, quality, lead time and risk, with every price converted to the same unit first. Pilot case: coffee filter paper, nine suppliers compared.",
    estateTag: "OP-02 · Experience in progress",
    estateTitle: 'Estate 3D <span class="thin">property tour</span>',
    estateIntro: "Built for real-estate agencies: they upload the photos of a listing and it becomes a tour the buyer moves through space by space. Swipe through this demo property to see how it feels.",
    estateStageAria: "Interactive property tour. Drag left or right to move between spaces, or use the arrow keys.",
    estatePrice: "$485,000 · Demo listing",
    estateHint: "← Swipe between spaces →",
    estateSpace: "Space",
    estat1: "Spaces in the tour",
    estat2v: "AI agent", estat2: "Answers from listing data",
    estat3v: "Agency panel", estat3: "Interested visitors & hot contacts",
    estat4v: "Any agency", estat4: "Each one uploads its listings",
    estateNote: "Sample spaces and figures for this demonstration; they do not show one real property. In the full system every swipe, question and booking feeds the agency panel: most-viewed spaces, frequent questions and hot contacts.",
    footerScope: "Worldwide scope",
    footerSignal: "Signal active · End of transmission",
    goChapter: "Go to chapter"
  },
  es: {
    loaderAria: "Entrar al portafolio",
    loaderTag: "Acceso · Consola profesional",
    loaderHint: "CARGANDO SEÑAL · TOCA PARA ENTRAR",
    navAria: "Capítulos",
    navConsole: "Consola", navMethod: "Método", navProjects: "Proyectos",
    navSpecialties: "Especialidades", navContact: "Contacto",
    signalActive: "Señal activa",
    heroText: "Construyo sitios web y herramientas internas, configuro agentes de IA para el trabajo repetitivo y uso los datos para comparar proveedores, precios y riesgos antes de decidir. Detrás de la <b>tecnología</b> hay años de <b>sourcing internacional y operaciones de seguridad</b>, y eso es lo que mantiene el trabajo con los pies en la tierra.",
    viewProjects: "Ver proyectos →", contactBtn: "Contacto",
    specDigital: "Especialidades · Digital",
    spec1t: "Desarrollo web", spec1s: "Sitios, paneles y herramientas internas, del primer boceto al mantenimiento.",
    spec2t: "Agentes de IA y automatización", spec2s: "Agentes que investigan, redactan, clasifican y dan seguimiento al trabajo rutinario.",
    spec3t: "Datos e inteligencia de negocio", spec3s: "Reportes en Excel y Power BI que muestran a dónde va el dinero.",
    objectives: "Objetivos",
    obj1: "Construir herramientas que la operación use todos los días.",
    obj2: "Pasar el trabajo repetitivo a agentes de IA, con una persona revisando el resultado.",
    obj3: "Poner los números frente a quien decide, en lenguaje claro.",
    obj4: "Comprar mejor: menor costo total sin poner en riesgo el suministro.",
    specOperations: "Especialidades · Operaciones",
    spec4t: "Sourcing internacional y cadena de suministro", spec4s: "Búsqueda de proveedores, negociación y costo total puesto en planta, no solo el precio unitario.",
    spec5t: "Ciberseguridad y riesgo", spec5s: "Concientización, control de accesos y detección de amenazas antes de que sean incidentes.",
    spec6t: "Seguridad física y operaciones militares", spec6s: "Planificación operativa y trabajo de seguridad realizado en el terreno.",
    toolsTitle: "Herramientas y técnicas",
    tool1t: "Investigación", tool1s: "Mercado y proveedores",
    tool2t: "Agentes de IA", tool2s: "Flujos y automatización",
    tool3t: "Análisis de datos", tool3s: "Reportes e indicadores",
    tool4t: "Cadena de suministro", tool4s: "Sourcing y negociación",
    tool5t: "Ciberseguridad", tool5s: "Riesgo y prevención",
    tool6t: "Seguridad operativa", tool6s: "Planificación y control",
    results: "Resultados e impacto",
    res1: "Horas recuperadas de tareas que nadie debería hacer a mano.",
    res2: "Decisiones con los números sobre la mesa.",
    res3: "Proveedores comparados por costo total, no por promesas.",
    res4: "Riesgos detectados temprano, cuando todavía es barato corregirlos.",
    globeAria: "Mapa mundial 3D interactivo. Arrastra para girarlo.",
    hudScopeLabel: "Alcance", scopeValue: "Mundial",
    hudNetwork: "Red de operaciones", nodes: "nodos",
    hudCapacity: "Capacidad de información", hudSignal: "Señal global",
    chip1: "Descubrir", chip2: "Analizar", chip3: "Construir",
    chip4: "Optimizar", chip5: "Monitorear",
    ioCaption: "Datos <b>→</b> Decisiones",
    dragHint: "← Arrastra el globo →",
    stackTitle: "Stack",
    stack1: "Desarrollo web", stack2: "Agentes de IA", stack3: "Automatización",
    stack5: "Sourcing global", stack6: "Gestión de riesgos",
    scrollCue: "Desliza para avanzar ↓",
    methodTag: "Capítulo 02 · Método",
    methodTitle: 'Método de <span class="thin">trabajo</span>',
    methodLead: "Las mismas cinco fases en cada proyecto, como trabaja un modelo generativo: entra mucha información desordenada y sale una decisión clara. Lo uso para construir software, automatizar un proceso, leer un mercado o corregir una cadena de suministro. Arrastra la órbita para cambiar de fase.",
    bhSceneAria: "Animación orbital de la fase activa del método de trabajo",
    stageAria: "Fases del método de trabajo orbitando un agujero negro. Arrastra a izquierda o derecha para cambiar de fase, o usa las flechas del teclado.",
    swipeHint: "← Arrastra la órbita →",
    replay: "↻ Repetir animación",
    phase: "Fase", workingMethod: "Método de trabajo",
    projectsTag: "Capítulo 03 · Operaciones",
    projectsTitle: 'Proyectos <span class="thin">en curso</span>',
    projectsLead: "Dos sistemas que estoy construyendo ahora mismo. El primero compara proveedores de materias primas; el segundo convierte las fotos de una publicación en un recorrido que el comprador desliza con el dedo. Ambos se abren aquí, para probarlos en vez de solo leer sobre ellos.",
    liveScene: "Demo interactiva",
    stageNow: "Etapa", stageNext: "Siguiente paso",
    openExperience: "Abrir la cadena de suministro →",
    openExperience2: "Abrir el recorrido →",
    openExperienceTitle: "Abrir experiencia",
    specialtiesTag: "Capítulo 04 · Especialidades",
    specialtiesTitle: 'Seis áreas, <span class="thin">un solo perfil</span>',
    specialtiesLead: "Seis áreas que normalmente viven en departamentos distintos. En mi caso vienen de la misma trayectoria, y por eso los proyectos de arriba mezclan código, compras y seguridad sin forzarlo.",
    contactTag: "Capítulo 05 · Contacto",
    contactTitle: 'Abre un canal <span class="thin">seguro</span><span class="accent">.</span>',
    contactLead: "Estoy abierto a trabajar en tecnología, IA y operaciones de negocio, en cualquier parte del mundo. Si tu equipo necesita a alguien que construya la herramienta y además entienda la operación que hay detrás, escríbeme.",
    expTag: "OP-01 · Experiencia en curso",
    expTitle: 'Inteligencia de <span class="thin">materias primas</span>',
    expIntro: "El sistema sigue una materia prima desde el proveedor hasta la planta. En el caso piloto es papel para filtros de café, y en cada eslabón registra lo que de verdad decide la compra: precio, calidad, tiempo de entrega y riesgo.",
    closeAria: "Cerrar experiencia",
    chainAria: "Animación de la cadena de suministro: proveedores, materia prima, transporte, planta e informe",
    link1: "Eslabón 01", node1name: "Proveedores",
    node1text: "Fabricantes, distribuidores y marketplaces B2B en toda la red.",
    node1chip: "Escaneo · precio y cantidad mínima",
    link2: "Eslabón 02", node2name: "Materia prima",
    node2text: "Papel para filtros de café: gramaje, formato y grado alimentario.",
    node2chip: "Calidad · especificaciones",
    link3: "Eslabón 03", node3name: "Transporte",
    node3text: "Ruta y flete desde cada proveedor hasta la planta compradora.",
    node3chip: "Entrega · tiempo y costo de flete",
    link4: "Eslabón 04", node4name: "Planta",
    node4text: "La fábrica recibe el insumo y sostiene su producción.",
    node4chip: "Costo total puesto en planta",
    link5: "Eslabón 05", node5name: "Informe",
    node5text: "Ranking de proveedores y recomendación de compra con su porqué.",
    node5chip: "Decisión · con evidencia",
    chainStart: "Preparando escaneo de la cadena…",
    reportTitle: "Informe comparativo listo",
    reportText: "Cada proveedor se puntúa por precio, calidad, tiempo de entrega y riesgo, con todos los precios convertidos antes a la misma unidad. Caso piloto: papel para filtros de café, nueve proveedores comparados.",
    estateTag: "OP-02 · Experiencia en curso",
    estateTitle: 'Estate 3D <span class="thin">recorrido inmobiliario</span>',
    estateIntro: "Hecho para agencias inmobiliarias: suben las fotos de una publicación y se convierte en un recorrido que el comprador recorre espacio a espacio. Desliza por esta propiedad de demostración para ver cómo se siente.",
    estateStageAria: "Recorrido interactivo de la propiedad. Arrastra a izquierda o derecha para cambiar de espacio, o usa las flechas del teclado.",
    estatePrice: "$485,000 · Publicación de demostración",
    estateHint: "← Desliza entre espacios →",
    estateSpace: "Espacio",
    estat1: "Espacios del recorrido",
    estat2v: "Agente de IA", estat2: "Responde con los datos de la publicación",
    estat3v: "Panel de agencia", estat3: "Interesados y contactos calientes",
    estat4v: "Cualquier agencia", estat4: "Cada una sube sus publicaciones",
    estateNote: "Espacios y cifras de muestra para esta demostración; no muestran una propiedad real única. En el sistema completo, cada deslizamiento, pregunta y reserva alimenta el panel de la agencia: espacios más mirados, preguntas frecuentes y contactos calientes.",
    footerScope: "Alcance mundial",
    footerSignal: "Señal activa · Fin de transmisión",
    goChapter: "Ir al capítulo"
  }
};

var SPECIALTIES = {
  en: [
    { title: "Technology & AI", coord: "TEC-01", items: [
      "Websites & internal tools",
      "AI agents for routine work",
      "Automation of repetitive processes",
      "JavaScript · HTML · CSS · Three.js"
    ]},
    { title: "Data, Sourcing & Operations", coord: "OPS-02", items: [
      "Excel · Power BI reporting",
      "Supplier search & negotiation",
      "Total landed cost analysis",
      "Procurement & cost control",
      "Operational continuity"
    ]},
    { title: "Security & Risk", coord: "SEG-03", items: [
      "Security awareness & training",
      "Risk assessment",
      "Access & information control",
      "Physical security operations",
      "Operational planning"
    ]}
  ],
  es: [
    { title: "Tecnología e IA", coord: "TEC-01", items: [
      "Sitios web y herramientas internas",
      "Agentes de IA para trabajo rutinario",
      "Automatización de procesos repetitivos",
      "JavaScript · HTML · CSS · Three.js"
    ]},
    { title: "Datos, sourcing y operaciones", coord: "OPS-02", items: [
      "Reportes en Excel · Power BI",
      "Búsqueda y negociación con proveedores",
      "Análisis de costo total puesto en planta",
      "Compras y control de costos",
      "Continuidad operativa"
    ]},
    { title: "Seguridad y riesgo", coord: "SEG-03", items: [
      "Concientización y formación en seguridad",
      "Evaluación de riesgos",
      "Control de accesos e información",
      "Operaciones de seguridad física",
      "Planificación operativa"
    ]}
  ]
};

var CONTENT = {
  en: {
    contact: [
      { label: "LinkedIn", value: "AlfonsoVi on LinkedIn",
        url: "https://www.linkedin.com/in/frank-ram%C3%ADrez-544713211" },
      { label: "Scope", value: "Worldwide", url: "" }
    ],
    projects: [
      {
        code: "OP-01", scene: "chain", experience: "chain",
        name: "Raw materials intelligence",
        role: "International Sourcing · Supplier analysis",
        status: "Pilot case ready",
        stage: "Coffee filter paper case, nine suppliers compared",
        next: "More raw materials and supplier coverage",
        description: "Compares suppliers of a key raw material and puts the result in one report: price, quality, lead times and risk, all converted to the same unit. The first working case is coffee filter paper, with nine suppliers researched and ranked.",
        technologies: ["Web research", "Comparative analysis", "Sourcing reports"],
        links: []
      },
      {
        code: "OP-02", scene: "wave", experience: "estate",
        cover: "assets/estate-exterior.jpg",
        name: "Estate 3D: real-estate tours",
        role: "Interactive tours · AI agent · Agency data",
        status: "Interactive demo",
        stage: "Swipeable tour with sample spaces and figures",
        next: "Real listing uploads and agency accounts",
        description: "Agencies upload the photos of a property and the listing becomes an interactive tour. An AI agent answers buyers' questions from the listing data, and the agency sees who was interested, which spaces they looked at and what they asked most. The tour here is a demonstration with sample spaces.",
        technologies: ["Interactive 3D-style tour", "AI agent", "Agency panel"],
        links: []
      }
    ],
    specialties: SPECIALTIES.en,
    cycle: [
      { n:"01", name:"Discover", text:"Detect signals in complex systems: needs, costs and risks.",
        readout:"PHASE 01 · DISCOVER: particles near the horizon are observed (data, processes, suppliers, risks) before building anything." },
      { n:"02", name:"Analyze", text:"Decode the information: patterns, alternatives and risk level.",
        readout:"PHASE 02 · ANALYZE: the encoded information is decoded. Options are compared with evidence: price, quality, lead time and risk." },
      { n:"03", name:"Build", text:"Information in, solution out: platform, automation or process.",
        readout:"PHASE 03 · BUILD: the system generates the solution (platform, automation, report or process) with security from the start." },
      { n:"04", name:"Optimize", text:"Compress the noise: maximum useful information, minimum waste.",
        readout:"PHASE 04 · OPTIMIZE: whatever adds no value is compressed away. Costs, suppliers, timelines and controls are fine-tuned." },
      { n:"05", name:"Monitor", text:"Watch the horizon: measure results and detect changes in time.",
        readout:"PHASE 05 · MONITOR: indicators under watch for changes. The method never ends: it returns to Discover, sharper each time." }
    ],
    chainSteps: [
      "LINK 01 · Scanning suppliers across the network: manufacturers, distributors and B2B marketplaces…",
      "LINK 02 · Verifying the raw material: specifications, quality and minimum quantity for each offer…",
      "LINK 03 · Calculating transport: freight and lead time to the plant…",
      "LINK 04 · Normalizing everything to the same unit and adding the total landed cost at plant…",
      "LINK 05 · Scoring price, quality, delivery and risk. Comparative report ready."
    ],
    estateRooms: [
      { img:"assets/estate-exterior.jpg", size:"0.42 acre", name:"Exterior & entry",
        desc:"Two-story contemporary facade with floor-to-ceiling glass, a deep front lawn and a 2-car garage." },
      { img:"assets/estate-living-room.jpg", size:"38 m²", name:"Living room",
        desc:"Open living room with a full glass wall to the yard. 3.2 m ceiling and engineered wood floors." },
      { img:"assets/estate-kitchen.jpg", size:"24 m²", name:"Open kitchen",
        desc:"Kitchen open to dining and living areas, with a quartz island and stainless appliances included." },
      { img:"assets/estate-primary-bedroom.jpg", size:"26 m²", name:"Primary bedroom",
        desc:"Primary suite with a sitting area by the windows, private bath and walk-in closet." },
      { img:"assets/estate-primary-bathroom.jpg", size:"9 m²", name:"Primary bathroom",
        desc:"Rain shower with large-format tile, built-in bench and a daylight window." },
      { img:"assets/estate-patio.jpg", size:"46 m²", name:"Patio & terrace",
        desc:"Covered terrace opening directly from the kitchen, with a fenced back yard." }
    ]
  },
  es: {
    contact: [
      { label: "LinkedIn", value: "AlfonsoVi en LinkedIn",
        url: "https://www.linkedin.com/in/frank-ram%C3%ADrez-544713211" },
      { label: "Alcance", value: "Mundial", url: "" }
    ],
    projects: [
      {
        code: "OP-01", scene: "chain", experience: "chain",
        name: "Inteligencia de materias primas",
        role: "International Sourcing · Análisis de proveedores",
        status: "Caso piloto listo",
        stage: "Caso del papel para filtros de café, nueve proveedores comparados",
        next: "Más materias primas y cobertura de proveedores",
        description: "Compara proveedores de una materia prima clave y pone el resultado en un solo informe: precio, calidad, tiempos de entrega y riesgo, todo convertido a la misma unidad. El primer caso funcional es el papel para filtros de café, con nueve proveedores investigados y ordenados en un ranking.",
        technologies: ["Investigación web", "Análisis comparativo", "Informes de sourcing"],
        links: []
      },
      {
        code: "OP-02", scene: "wave", experience: "estate",
        cover: "assets/estate-exterior.jpg",
        name: "Estate 3D: recorridos inmobiliarios",
        role: "Recorridos interactivos · Agente de IA · Datos para la agencia",
        status: "Demo interactiva",
        stage: "Recorrido deslizable con espacios y cifras de muestra",
        next: "Subida de publicaciones reales y cuentas de agencia",
        description: "Las agencias suben las fotos de una propiedad y la publicación se convierte en un recorrido interactivo. Un agente de IA responde las preguntas de los compradores con los datos de la publicación, y la agencia ve quién se interesó, qué espacios miró y qué preguntó más. El recorrido de aquí es una demostración con espacios de muestra.",
        technologies: ["Recorrido interactivo 3D", "Agente de IA", "Panel de agencia"],
        links: []
      }
    ],
    specialties: SPECIALTIES.es,
    cycle: [
      { n:"01", name:"Descubrir", text:"Detectar señales en sistemas complejos: necesidades, costos y riesgos.",
        readout:"FASE 01 · DESCUBRIR: se observan las partículas cerca del horizonte (datos, procesos, proveedores, riesgos) antes de construir nada." },
      { n:"02", name:"Analizar", text:"Decodificar la información: patrones, alternativas y nivel de riesgo.",
        readout:"FASE 02 · ANALIZAR: la información codificada se decodifica. Las opciones se comparan con evidencia: precio, calidad, tiempo y riesgo." },
      { n:"03", name:"Construir", text:"Entra información, sale una solución: plataforma, automatización o proceso.",
        readout:"FASE 03 · CONSTRUIR: el sistema genera la solución (plataforma, automatización, informe o proceso) con seguridad desde el inicio." },
      { n:"04", name:"Optimizar", text:"Comprimir el ruido: máxima información útil, mínimo desperdicio.",
        readout:"FASE 04 · OPTIMIZAR: se comprime lo que no aporta. Costos, proveedores, tiempos y controles quedan afinados." },
      { n:"05", name:"Monitorear", text:"Vigilar el horizonte: medir resultados y detectar cambios a tiempo.",
        readout:"FASE 05 · MONITOREAR: indicadores bajo vigilancia en busca de cambios. El método no termina: vuelve a Descubrir, cada vez más fino." }
    ],
    chainSteps: [
      "ESLABÓN 01 · Escaneando proveedores en la red: fabricantes, distribuidores y marketplaces B2B…",
      "ESLABÓN 02 · Verificando la materia prima: especificaciones, calidad y cantidad mínima de cada oferta…",
      "ESLABÓN 03 · Calculando transporte: flete y tiempo de entrega hasta la planta…",
      "ESLABÓN 04 · Normalizando todo a la misma unidad y sumando el costo total puesto en planta…",
      "ESLABÓN 05 · Puntuando precio, calidad, entrega y riesgo. Informe comparativo listo."
    ],
    estateRooms: [
      { img:"assets/estate-exterior.jpg", size:"0.42 acres", name:"Exterior y entrada",
        desc:"Fachada contemporánea de dos plantas con ventanales de piso a techo, jardín delantero amplio y garaje para 2 autos." },
      { img:"assets/estate-living-room.jpg", size:"38 m²", name:"Sala de estar",
        desc:"Sala abierta con ventanal completo hacia el jardín. Techo de 3.2 m y piso de madera de ingeniería." },
      { img:"assets/estate-kitchen.jpg", size:"24 m²", name:"Cocina abierta",
        desc:"Cocina abierta al comedor y la sala, con isla central de cuarzo y electrodomésticos de acero inoxidable incluidos." },
      { img:"assets/estate-primary-bedroom.jpg", size:"26 m²", name:"Habitación principal",
        desc:"Suite principal con zona de estar junto a los ventanales, baño privado y vestidor." },
      { img:"assets/estate-primary-bathroom.jpg", size:"9 m²", name:"Baño principal",
        desc:"Ducha de lluvia con azulejo de gran formato, banca integrada y ventana con luz natural." },
      { img:"assets/estate-patio.jpg", size:"46 m²", name:"Patio y terraza",
        desc:"Terraza cubierta con salida directa desde la cocina y jardín trasero cercado." }
    ]
  }
};

var lang = "en";
function t(key){ return TEXT[lang][key]; }
function content(){ return CONTENT[lang]; }

var pulseBoost = 1;
var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}

/* Render: working-method cycle */
var cycleIcons = [
  '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
  '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  '<path d="M4.9 19.1a10 10 0 0 1 0-14.2M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M19.1 4.9a10 10 0 0 1 0 14.2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>'
];
var cycleWrap = document.getElementById("cycleWrap");
var cycleReadout = document.getElementById("cycleReadout");
var currentStep = 0;
function renderCycle(){
  cycleWrap.innerHTML = "";
  content().cycle.forEach(function(step, i){
    var b = document.createElement("button");
    b.className = "step"; b.type = "button";
    b.setAttribute("aria-label", t("phase") + " " + step.n + ": " + step.name);
    b.innerHTML = '<span class="ring"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + cycleIcons[i] + '</svg></span>' +
      '<span class="n">' + t("phase").toUpperCase() + ' ' + step.n + '</span><h3>' + esc(step.name) + '</h3><p>' + esc(step.text) + '</p>';
    b.addEventListener("click", function(){ goToPhase(i); });
    cycleWrap.appendChild(b);
  });
  activateStep(currentStep, 0, true);
}
/* Orbital method scene: particles falling into the black hole */
var bhScene = document.getElementById("bhScene");
var bhOrbit = document.getElementById("bhOrbit");
for (var pi2 = 0; pi2 < 26; pi2++){
  var dot = document.createElement("span");
  if (pi2 % 4 === 0) dot.className = "hot";
  dot.style.setProperty("--a", Math.round(Math.random() * 360) + "deg");
  dot.style.setProperty("--r", Math.round(95 + Math.random() * 185) + "px");
  dot.style.setProperty("--dur", (4.6 + Math.random() * 4.4).toFixed(2) + "s");
  dot.style.setProperty("--del", (-Math.random() * 7).toFixed(2) + "s");
  bhOrbit.appendChild(dot);
}
function playBh(){
  bhScene.classList.remove("playing", "caption-done");
  void bhScene.offsetWidth; /* restart the opening animation */
  bhScene.classList.add("playing");
}
/* Las fases viajan en la órbita; la del frente es la activa. */
var methodStage = document.getElementById("methodStage");
var bhCaption = bhScene.querySelector(".bh-caption");
var bhNodes = document.getElementById("bhNodes");
var bhNodeEls = [], nodesLang = "";
var phaseFloat = 0, phaseTarget = 0, orbitRaf = null;
var captionTimer = null, pendingStep = null;
function modPhase(n){
  var total = content().cycle.length;
  return ((n % total) + total) % total;
}
function setWarp(pull, energy){
  if (REDUCED){ pull = 0; energy = 0; }
  methodStage.style.setProperty("--pull", pull.toFixed(3));
  methodStage.style.setProperty("--energy", energy.toFixed(3));
  methodStage.style.setProperty("--tilty", (pull * 9).toFixed(2) + "deg");
}
function buildNodes(){
  bhNodes.innerHTML = ""; bhNodeEls = []; nodesLang = lang;
  content().cycle.forEach(function(step){
    var el = document.createElement("span");
    el.className = "bh-node";
    el.innerHTML = "<b>" + esc(step.n) + "</b><em>" + esc(step.name) + "</em>";
    bhNodes.appendChild(el); bhNodeEls.push(el);
  });
  renderOrbit();
}
function renderOrbit(){
  if (!bhNodeEls.length) return;
  var w = bhScene.clientWidth || 900;
  var cx = w * (w <= 760 ? .62 : .67);
  var maxEff = Math.max(70, Math.min(cx, w - cx) - 36);
  var rx = Math.min(258, maxEff / (w <= 760 ? .68 : 1)), ry = rx * .36;
  bhNodeEls.forEach(function(el, i){
    var ang = (90 + (phaseFloat - i) * 72) * Math.PI / 180;
    var depth = (Math.sin(ang) + 1) / 2; /* 1 = front of the ellipse */
    el.style.transform = "translate(" + (Math.cos(ang) * rx).toFixed(1) + "px," +
      (Math.sin(ang) * ry).toFixed(1) + "px) translate(-50%,-50%) scale(" +
      (.52 + depth * .78).toFixed(3) + ")";
    el.style.opacity = (.32 + depth * .68).toFixed(3);
    el.style.zIndex = depth > .55 ? 6 : 1; /* back bodies pass behind the core */
    el.style.setProperty("--depth", depth.toFixed(3));
  });
}
function previewStep(i){
  cycleWrap.querySelectorAll(".step").forEach(function(s, j){
    s.classList.toggle("active", j === i);
  });
  document.querySelectorAll("#bhProgress i").forEach(function(seg, j){
    seg.classList.toggle("on", j <= i);
  });
  bhNodeEls.forEach(function(el, j){ el.classList.toggle("active", j === i); });
}
function animateOrbitTo(target){
  phaseTarget = target;
  cancelAnimationFrame(orbitRaf);
  if (REDUCED){ phaseFloat = target; setWarp(0, 0); renderOrbit(); return; }
  var from = phaseFloat, dist = target - from;
  if (Math.abs(dist) < .001){ phaseFloat = target; setWarp(0, 0); renderOrbit(); return; }
  var dur = 420 + 240 * Math.min(2, Math.abs(dist)), t0 = performance.now();
  (function frame(now){
    var p = Math.min(1, (now - t0) / dur);
    /* Ease-out with a slight overshoot: the phase swings past the
       front and settles back, like a body caught by gravity. */
    var c = .85, e = 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
    phaseFloat = from + dist * e;
    setWarp(Math.sign(dist) * (1 - p) * .75,
            Math.min(1, Math.abs(dist) * .8) * (1 - p));
    renderOrbit();
    if (p < 1) orbitRaf = requestAnimationFrame(frame);
    else { phaseFloat = target; setWarp(0, 0); renderOrbit(); }
  })(t0);
}
function transitionCaption(index, dir){
  pendingStep = index;
  methodStage.classList.add("swiped");
  clearTimeout(captionTimer);
  if (REDUCED){
    methodStage.style.setProperty("--dragx", "0");
    bhCaption.style.opacity = ""; bhCaption.style.filter = "";
    activateStep(index, dir, true); pendingStep = null; return;
  }
  methodStage.classList.remove("dragging");
  methodStage.style.setProperty("--dragx", String(dir * -170));
  bhCaption.style.opacity = "0";
  captionTimer = setTimeout(function(){
    /* Only the caption resets instantly (its entrance animation
       covers the jump); the core and readout ease back. */
    methodStage.classList.add("caption-reset");
    methodStage.style.setProperty("--dragx", "0");
    bhCaption.style.opacity = ""; bhCaption.style.filter = "";
    void methodStage.offsetWidth;
    methodStage.classList.remove("caption-reset");
    activateStep(pendingStep, dir);
    pendingStep = null;
  }, 190);
}
function goToPhase(index, dirHint){
  var total = content().cycle.length;
  var base = Math.round(phaseTarget), current = modPhase(base);
  var raw = index - current, delta;
  if (dirHint > 0) delta = raw <= 0 ? raw + total : raw;
  else if (dirHint < 0) delta = raw >= 0 ? raw - total : raw;
  else { delta = modPhase(raw); if (delta > total / 2) delta -= total; }
  if (delta === 0){
    if (index === currentStep && Math.abs(phaseFloat - phaseTarget) < .01)
      activateStep(index, 0); /* tapping the active phase replays it */
    else { animateOrbitTo(phaseTarget); transitionCaption(index, dirHint || 1); }
    return;
  }
  animateOrbitTo(base + delta);
  transitionCaption(index, Math.sign(delta));
}
function goPhase(dir){
  goToPhase(modPhase(Math.round(phaseTarget) + dir), dir);
}
addEventListener("resize", renderOrbit);

function activateStep(i, dir, instant){
  currentStep = i;
  bhScene.dataset.dir = dir || 0;
  if (nodesLang !== lang) buildNodes();
  if (instant){
    clearTimeout(captionTimer); pendingStep = null;
    cancelAnimationFrame(orbitRaf);
    phaseFloat = phaseTarget = i;
    setWarp(0, 0); renderOrbit();
  }
  previewStep(i);
  cycleReadout.innerHTML = "<b>&gt;_</b> " + esc(content().cycle[i].readout);
  pulseBoost = 1 + i * 0.45;
  bhScene.dataset.phase = i;
  document.getElementById("bhNum").textContent =
    t("phase") + " " + content().cycle[i].n + " · " + t("workingMethod");
  document.getElementById("bhName").textContent = content().cycle[i].name;
  document.getElementById("bhText").textContent = content().cycle[i].text;
  playBh();
}
document.getElementById("bhReplay").addEventListener("click", playBh);
renderCycle();
/* When the section scrolls into view, the active phase opens again */
new IntersectionObserver(function(entries, obs){
  if (entries[0].isIntersecting){ bhScene.dataset.dir = 0; playBh(); obs.disconnect(); }
}, { threshold: 0.35 }).observe(document.getElementById("methodStage"));

/* Arrastrar la órbita: al soltar con impulso, la inercia asienta la fase más cercana. */
var swipe = null;
bhCaption.addEventListener("animationend", function(e){
  if (e.animationName.indexOf("captionIn") === 0) bhScene.classList.add("caption-done");
});
function resumeOrbit(){
  animateOrbitTo(phaseTarget);
  var idx = modPhase(Math.round(phaseTarget));
  if (idx !== currentStep)
    transitionCaption(idx, Math.sign(phaseTarget - phaseFloat) || 1);
}
methodStage.addEventListener("pointerdown", function(e){
  if (e.button !== undefined && e.button !== 0) return;
  if (e.target.closest && e.target.closest("button")) return; /* replay keeps its click */
  clearTimeout(captionTimer); pendingStep = null;
  cancelAnimationFrame(orbitRaf); /* grab the orbit mid-flight */
  methodStage.style.setProperty("--dragx", "0");
  bhCaption.style.opacity = ""; bhCaption.style.filter = "";
  swipe = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, locked: false,
            vx: 0, lastX: e.clientX, lastT: performance.now(),
            startPhase: phaseFloat,
            pxPerPhase: Math.max(150, Math.min(240, methodStage.clientWidth * .22)) };
});
methodStage.addEventListener("pointermove", function(e){
  if (!swipe || e.pointerId !== swipe.id){
    /* Hover: the scene leans toward the cursor, core in front. */
    if (e.pointerType === "touch" || REDUCED) return;
    var r = methodStage.getBoundingClientRect();
    var nx = ((e.clientX - r.left) / r.width - .5) * 2;
    var ny = ((e.clientY - r.top) / r.height - .5) * 2;
    methodStage.style.setProperty("--parx", (nx * 9).toFixed(1) + "px");
    methodStage.style.setProperty("--pary", (ny * 6).toFixed(1) + "px");
    methodStage.style.setProperty("--tiltx", (-ny * 6).toFixed(2) + "deg");
    methodStage.style.setProperty("--tilty", (nx * 8).toFixed(2) + "deg");
    return;
  }
  var dx = e.clientX - swipe.x0, dy = e.clientY - swipe.y0;
  if (!swipe.locked){
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
    if (Math.abs(dy) > Math.abs(dx)){ swipe = null; resumeOrbit(); return; } /* vertical scroll wins */
    swipe.locked = true;
    methodStage.classList.add("dragging");
    try { methodStage.setPointerCapture(e.pointerId); } catch (err) {}
  }
  e.preventDefault();
  var now = performance.now();
  if (now > swipe.lastT){
    swipe.vx = (e.clientX - swipe.lastX) / (now - swipe.lastT);
    swipe.lastX = e.clientX; swipe.lastT = now;
  }
  swipe.dx = dx;
  /* The orbit itself follows the finger: drag left, next phase
     swings in from the right; drag right, the previous returns. */
  phaseFloat = swipe.startPhase - dx / swipe.pxPerPhase;
  renderOrbit();
  setWarp(Math.max(-1, Math.min(1, -dx / 190)), Math.min(1, Math.abs(dx) / 170));
  /* resistance past 130px so the scene never tears at the edges */
  var shown = Math.abs(dx) <= 130 ? dx
    : (dx > 0 ? 130 + (dx - 130) * .35 : -130 + (dx + 130) * .35);
  methodStage.style.setProperty("--dragx", shown.toFixed(1));
  /* Caption fades and blurs most halfway between two phases */
  var frac = Math.abs(phaseFloat - Math.round(phaseFloat));
  bhCaption.style.opacity = String(1 - frac * .9);
  bhCaption.style.filter = frac > .04 ? "blur(" + (frac * 7).toFixed(1) + "px)" : "";
  previewStep(modPhase(Math.round(phaseFloat)));
});
methodStage.addEventListener("pointerleave", function(){
  if (swipe) return;
  ["--parx", "--pary"].forEach(function(v){ methodStage.style.setProperty(v, "0px"); });
  ["--tiltx", "--tilty"].forEach(function(v){ methodStage.style.setProperty(v, "0deg"); });
});
function endSwipe(e, cancelled){
  if (!swipe || e.pointerId !== swipe.id) return;
  var dx = swipe.dx, vx = swipe.vx, wasLocked = swipe.locked;
  var startPhase = swipe.startPhase, pxPerPhase = swipe.pxPerPhase;
  swipe = null;
  methodStage.classList.remove("dragging");
  if (!wasLocked){ resumeOrbit(); return; } /* a tap: settle where it was heading */
  /* Momentum: a flick projects the orbit forward before it snaps */
  var projected = cancelled ? phaseFloat : phaseFloat - vx * 170 / pxPerPhase;
  projected = Math.max(startPhase - 2.3, Math.min(startPhase + 2.3, projected));
  var targetFloat = Math.round(projected);
  var index = modPhase(targetFloat);
  animateOrbitTo(targetFloat);
  if (Math.abs(dx) > 24) methodStage.classList.add("swiped");
  if (index === currentStep){
    methodStage.style.setProperty("--dragx", "0");
    bhCaption.style.opacity = ""; bhCaption.style.filter = "";
    previewStep(index);
  } else {
    var dir = Math.sign(targetFloat - Math.round(startPhase)) || (dx < 0 ? 1 : -1);
    transitionCaption(index, dir);
  }
}
methodStage.addEventListener("pointerup", function(e){ endSwipe(e, false); });
methodStage.addEventListener("pointercancel", function(e){ endSwipe(e, true); });
methodStage.addEventListener("keydown", function(e){
  if (e.key === "ArrowRight"){ e.preventDefault(); goPhase(1); }
  else if (e.key === "ArrowLeft"){ e.preventDefault(); goPhase(-1); }
});

/* Render: projects */
var projectGrid = document.getElementById("projectGrid");
function renderProjects(){
  projectGrid.innerHTML = "";
  content().projects.forEach(function(p){
    var card = document.createElement("article");
    card.className = "project reveal";
    var tags = p.technologies.map(function(tag){ return "<span>" + esc(tag) + "</span>"; }).join("");
    var links = (p.links || []).map(function(l){
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.text) + " ↗</a>";
    }).join("");
    var openBtn = p.experience
      ? '<button class="open-exp" type="button" data-open-exp="' + esc(p.experience) + '" aria-haspopup="dialog">' +
        esc(t(p.experience === "estate" ? "openExperience2" : "openExperience")) + '</button>' : "";
    var sceneInner = p.cover
      ? '<img class="cover" loading="lazy" decoding="async" src="' + esc(p.cover) + '" alt="' + esc(p.name) + '"><span class="cover-shade"></span>'
      : '<canvas data-scene="' + esc(p.scene) + '"></canvas>';
    card.innerHTML =
      '<div class="scene"' + (p.experience ? ' data-open-exp="' + esc(p.experience) + '" title="' + esc(t("openExperienceTitle")) + '"' : "") +
      '><span class="tag">' + esc(p.code) + ' · ' + esc(t("liveScene")) + '</span>' +
      '<span class="state">● ' + esc(p.status) + '</span>' + sceneInner + '</div>' +
      '<div class="body"><h3>' + esc(p.name) + '</h3><div class="role">' + esc(p.role) + '</div>' +
      "<p>" + esc(p.description) + "</p>" + (tags ? '<div class="tags">' + tags + "</div>" : "") +
      '<div class="project-stage">' +
      '<div><span>' + esc(t("stageNow")) + '</span><b>' + esc(p.stage) + '</b></div>' +
      '<div><span>' + esc(t("stageNext")) + '</span><b>' + esc(p.next) + '</b></div></div>' +
      (links ? '<div class="links">' + links + "</div>" : "") + openBtn + "</div>";
    projectGrid.appendChild(card);
  });
}
renderProjects();

/* Render: specialties */
var specialtiesGrid = document.getElementById("specialtiesGrid");
function renderSpecialties(){
  specialtiesGrid.innerHTML = "";
  content().specialties.forEach(function(col){
    var d = document.createElement("article");
    d.className = "panel reveal";
    d.innerHTML = '<span class="coord">' + esc(col.coord) + '</span><h3>' + esc(col.title) + "</h3>" +
      col.items.map(function(it){
        return '<div class="skill"><span>' + esc(it) + "</span></div>";
      }).join("");
    specialtiesGrid.appendChild(d);
  });
}
renderSpecialties();

/* Render: contact */
var contactGrid = document.getElementById("contactGrid");
function renderContact(){
  contactGrid.innerHTML = "";
  content().contact.forEach(function(c){
    if (!c.value) return;
    var el = document.createElement(c.url ? "a" : "div");
    el.className = "contact-card reveal";
    if (c.url){ el.href = c.url; el.target = "_blank"; el.rel = "noopener"; }
    el.innerHTML = '<div class="clabel">' + esc(c.label) + '</div>' +
      '<div class="cvalue">' + esc(c.value) + (c.url ? " ↗" : "") + "</div>";
    contactGrid.appendChild(el);
  });
}
renderContact();

/* Language switch: static texts via data-i18n, dynamic sections
   re-rendered from CONTENT. English is the default on every load. */
function setLang(next){
  if (next !== "en" && next !== "es") return;
  lang = next;
  document.documentElement.lang = next;
  document.querySelectorAll(".lang-toggle button").forEach(function(b){
    var on = b.dataset.lang === next;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var v = t(el.dataset.i18n); if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function(el){
    var v = t(el.dataset.i18nHtml); if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function(el){
    var v = t(el.dataset.i18nAria); if (v !== undefined) el.setAttribute("aria-label", v);
  });
  renderCycle();
  renderProjects();
  renderSpecialties();
  renderContact();
  initProjectScenes();
  watchReveals();
  var signals = document.getElementById("hudSignals");
  if (signals && signals.textContent.trim() !== "—")
    signals.textContent = "7 " + t("nodes");
  document.querySelectorAll("#railDots button").forEach(function(b, i){
    b.setAttribute("aria-label", t("goChapter") + " " + ("0" + (i + 1)));
  });
  if (window.__chainLangChanged) window.__chainLangChanged();
  if (window.__estateLangChanged) window.__estateLangChanged();
}
document.querySelectorAll(".lang-toggle button").forEach(function(b){
  b.addEventListener("click", function(){ setLang(b.dataset.lang); });
});

document.getElementById("footYear").textContent = new Date().getFullYear();

/* Loader */
var loader = document.getElementById("loader");
var loadNum = document.getElementById("loadNum");
var loadBar = document.getElementById("loadBar");
var loadStart = performance.now(), loadDone = false;
function finishLoad(){
  if (loadDone) return; loadDone = true;
  loadNum.textContent = "100"; loadBar.style.width = "100%";
  setTimeout(function(){ loader.classList.add("done"); revealCheck(); setTimeout(function(){ loader.remove(); }, 800); }, 180);
}
loader.addEventListener("click", finishLoad);
loader.addEventListener("keydown", function(e){
  if (e.key === "Enter" || e.key === " "){ e.preventDefault(); finishLoad(); }
});
(function tickLoad(){
  if (loadDone) return;
  var elapsed = performance.now() - loadStart;
  var p = Math.min(1, elapsed / (REDUCED ? 60 : 1150));
  var eased = 1 - Math.pow(1 - p, 3);
  /* Entry waits for the globe to paint its first frame (3 s cap),
     so the console never shows with the globe half-loaded. */
  if (p >= 0.55 && !window.__revealed){ window.__revealed = true; revealCheck(); }
  var waiting = p >= 1 && !window.__globeReady && elapsed < 3000;
  loadNum.textContent = waiting ? 99 : Math.round(eased * 100);
  loadBar.style.width = (waiting ? 99 : eased * 100) + "%";
  if (p < 1 || waiting) requestAnimationFrame(tickLoad); else finishLoad();
})();

/* Reveal on scroll */
var revealEls = document.querySelectorAll(".reveal");
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if (en.isIntersecting){
      en.target.classList.add("in");
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
function watchReveals(){
  document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
    if (REDUCED || el.getBoundingClientRect().top < innerHeight * 0.92){
      el.classList.add("in");
    } else io.observe(el);
  });
}
function revealCheck(){ watchReveals(); }
if (REDUCED) revealEls.forEach(function(el){ el.classList.add("in"); });

/* Chapter rail + progress */
var sections = Array.prototype.slice.call(document.querySelectorAll("section[data-chapter]"));
var railDots = document.getElementById("railDots");
var railFill = document.getElementById("railFill");
var railNum = document.getElementById("railNum");
sections.forEach(function(sec){
  var b = document.createElement("button");
  b.type = "button"; b.setAttribute("aria-label", t("goChapter") + " " + sec.dataset.chapter);
  b.innerHTML = "<i></i>";
  b.addEventListener("click", function(){ sec.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" }); });
  railDots.appendChild(b);
});
function onScroll(){
  var max = document.documentElement.scrollHeight - innerHeight;
  railFill.style.height = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  var current = 0;
  sections.forEach(function(sec, i){
    if (sec.getBoundingClientRect().top < innerHeight * 0.45) current = i;
  });
  railNum.textContent = sections[current].dataset.chapter + " / 05";
  railDots.querySelectorAll("button").forEach(function(d, i){ d.classList.toggle("active", i === current); });
  document.querySelectorAll("nav.chapters a").forEach(function(a){
    a.classList.toggle("active", a.dataset.nav === sections[current].id);
  });
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Information-capacity counter: the exponent climbs to 122 */
(function(){
  var el = document.getElementById("hudBits");
  if (!el) return;
  function setBits(e){ el.innerHTML = "~10<sup>" + e + "</sup> bits"; }
  if (REDUCED){ setBits(122); return; }
  var t0 = null;
  function tick(ts){
    if (!t0) t0 = ts;
    var p = Math.min(1, (ts - t0) / 2600);
    setBits(Math.round((1 - Math.pow(1 - p, 3)) * 122));
    if (p < 1) requestAnimationFrame(tick);
  }
  setTimeout(function(){ requestAnimationFrame(tick); }, 1300);
})();

/* HUD clock */
var hudClock = document.getElementById("hudClock");
setInterval(function(){
  var d = new Date();
  hudClock.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()].map(function(n){
    return String(n).padStart(2, "0");
  }).join(":");
}, 1000);

/* OP-01 experience: animated supply chain */
(function(){
  var modal = document.getElementById("expModal");
  if (!modal) return;
  var readout = document.getElementById("chainReadout");
  var closeBtn = modal.querySelector(".exp-close");
  var steps = [];
  var timers = [], lastFocus = null;
  function clearTimers(){ timers.forEach(clearTimeout); timers = []; }
  function play(){
    steps = content().chainSteps;
    clearTimers();
    modal.classList.remove("playing");
    void modal.offsetWidth; /* restart the CSS animations */
    modal.classList.add("playing");
    if (REDUCED){ readout.textContent = steps[steps.length - 1]; return; }
    readout.textContent = t("chainStart");
    steps.forEach(function(text, i){
      timers.push(setTimeout(function(){ readout.textContent = text; }, 350 + i * 1200));
    });
  }
  function openExp(trigger){
    lastFocus = trigger || document.activeElement;
    modal.hidden = false;
    document.documentElement.style.overflow = "hidden";
    play();
    closeBtn.focus();
  }
  function closeExp(){
    clearTimers();
    modal.classList.remove("playing");
    modal.hidden = true;
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  /* Delegation: project cards are re-rendered on language switch. */
  document.addEventListener("click", function(e){
    var trigger = e.target.closest ? e.target.closest('[data-open-exp="chain"]') : null;
    if (trigger) openExp(trigger);
  });
  window.__chainLangChanged = function(){ if (!modal.hidden) play(); };
  modal.querySelectorAll("[data-close-exp]").forEach(function(el){
    el.addEventListener("click", closeExp);
  });
  document.getElementById("chainReplay").addEventListener("click", play);
  addEventListener("keydown", function(e){
    if (e.key === "Escape" && !modal.hidden) closeExp();
  });
})();

/* OP-02 Estate 3D: una posición continua (en espacios) mueve todo el recorrido. */
(function(){
  var modal = document.getElementById("estateModal");
  if (!modal) return;
  var stage = document.getElementById("estateStage");
  var thumbs = document.getElementById("estateThumbs");
  var countEl = document.getElementById("estateCount");
  var enumEl = document.getElementById("estateEnum");
  var nameEl = document.getElementById("estateName");
  var descEl = document.getElementById("estateDesc");
  var barEl = document.getElementById("estateBar");
  var closeBtn = modal.querySelector(".exp-close");
  var rooms = [], slides = [], pos = 0, shown = -1, lastFocus = null;
  var anim = null, dragging = false;

  function wrapDelta(i){
    var n = rooms.length, d = i - pos;
    d = ((d % n) + n) % n;
    if (d > n / 2) d -= n;
    return d;
  }
  function render(){
    var n = rooms.length;
    slides.forEach(function(sl, i){
      var d = wrapDelta(i), ad = Math.abs(d);
      var x = d * 100;
      var rot = Math.max(-1, Math.min(1, d)) * -34;
      var scale = 1 - Math.min(ad, 1) * 0.07;
      sl.style.transform = "translateX(" + x + "%) rotateY(" + rot + "deg) scale(" + scale + ")";
      sl.style.opacity = ad >= 1.02 ? "0" : String(1 - Math.max(0, ad - 0.72) * 2.4);
      sl.style.zIndex = String(10 - Math.round(ad * 4));
      sl.style.visibility = ad >= 1.02 ? "hidden" : "visible";
      var img = sl.firstChild;
      if (img) img.style.transform = "translateX(" + (d * -4.2) + "%) scale(1.04)";
    });
    var idx = ((Math.round(pos) % n) + n) % n;
    if (idx !== shown){
      shown = idx;
      var r = rooms[idx];
      countEl.textContent = ("0" + (idx + 1)) + " / 0" + n;
      enumEl.textContent = t("estateSpace") + " 0" + (idx + 1) + " · " + r.size;
      nameEl.textContent = r.name;
      descEl.textContent = r.desc;
      thumbs.querySelectorAll("button").forEach(function(b, i){
        b.classList.toggle("active", i === idx);
        b.setAttribute("aria-pressed", i === idx ? "true" : "false");
      });
    }
    var frac = (((pos % n) + n) % n) / (n - 1);
    barEl.style.width = ((1 + Math.min(frac, 1) * (n - 1)) / n * 100) + "%";
  }
  function build(){
    rooms = content().estateRooms;
    slides.forEach(function(sl){ sl.remove(); });
    slides = rooms.map(function(r){
      var d = document.createElement("div");
      d.className = "estate-slide";
      var img = document.createElement("img");
      img.loading = "lazy"; img.decoding = "async"; img.src = r.img; img.alt = r.name; img.draggable = false;
      d.appendChild(img);
      stage.insertBefore(d, stage.firstChild);
      return d;
    });
    thumbs.innerHTML = "";
    rooms.forEach(function(r, i){
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", r.name);
      b.innerHTML = '<img loading="lazy" decoding="async" src="' + esc(r.img) + '" alt=""><span>' + esc(r.name) + "</span>";
      b.addEventListener("click", function(){ goTo(i); });
      thumbs.appendChild(b);
    });
    shown = -1;
    render();
  }
  function settle(target){
    if (anim) cancelAnimationFrame(anim);
    if (REDUCED){ pos = target; render(); return; }
    var from = pos, t0 = performance.now(), dur = 520;
    (function step(ts){
      var p = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      /* slight overshoot, like the tour catching its breath */
      pos = from + (target - from) * (e + Math.sin(p * Math.PI) * 0.018 * Math.sign(target - from || 1));
      render();
      if (p < 1) anim = requestAnimationFrame(step);
      else { pos = target; render(); anim = null; }
    })(t0);
  }
  function goTo(i){
    var n = rooms.length;
    var base = Math.round(pos / n) * n;
    var candidates = [base + i - n, base + i, base + i + n];
    var target = candidates.reduce(function(a, b){
      return Math.abs(b - pos) < Math.abs(a - pos) ? b : a;
    });
    stage.classList.add("swiped");
    settle(target);
  }

  /* Drag: the spaces follow the finger; flicks keep inertia. */
  var startX = 0, startPos = 0, lastX = 0, lastT = 0, vel = 0, moved = false, pointerId = null;
  function pxPerSpace(){ return Math.max(180, stage.clientWidth * 0.62); }
  stage.addEventListener("pointerdown", function(e){
    if (anim) cancelAnimationFrame(anim);
    dragging = true; moved = false; pointerId = e.pointerId;
    startX = lastX = e.clientX; startPos = pos; vel = 0; lastT = performance.now();
  });
  stage.addEventListener("pointermove", function(e){
    if (!dragging || e.pointerId !== pointerId) return;
    var dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 7){
      moved = true;
      stage.classList.add("dragging", "swiped");
      try { stage.setPointerCapture(pointerId); } catch (err) {}
    }
    if (!moved) return;
    var now = performance.now(), dt = Math.max(1, now - lastT);
    vel = 0.75 * vel + 0.25 * ((e.clientX - lastX) / dt);
    lastX = e.clientX; lastT = now;
    pos = startPos - dx / pxPerSpace();
    render();
  });
  function endDrag(e){
    if (!dragging || (e && e.pointerId !== pointerId)) return;
    dragging = false;
    stage.classList.remove("dragging");
    if (!moved) return;
    var projected = pos - vel * 190 / pxPerSpace();
    projected = Math.max(startPos - 2.4, Math.min(startPos + 2.4, projected));
    settle(Math.round(projected));
  }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("wheel", function(e){
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    stage.classList.add("swiped");
    settle(Math.round(pos) + (e.deltaX > 0 ? 1 : -1));
  }, { passive: false });
  stage.addEventListener("keydown", function(e){
    if (e.key === "ArrowRight"){ e.preventDefault(); stage.classList.add("swiped"); settle(Math.round(pos) + 1); }
    else if (e.key === "ArrowLeft"){ e.preventDefault(); stage.classList.add("swiped"); settle(Math.round(pos) - 1); }
  });

  function openEstate(trigger){
    lastFocus = trigger || document.activeElement;
    if (!rooms.length) build();
    modal.hidden = false;
    document.documentElement.style.overflow = "hidden";
    render();
    closeBtn.focus();
  }
  function closeEstate(){
    modal.hidden = true;
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function(e){
    var trigger = e.target.closest ? e.target.closest('[data-open-exp="estate"]') : null;
    if (trigger) openEstate(trigger);
  });
  modal.querySelectorAll("[data-close-estate]").forEach(function(el){
    el.addEventListener("click", closeEstate);
  });
  addEventListener("keydown", function(e){
    if (e.key === "Escape" && !modal.hidden) closeEstate();
  });
  window.__estateLangChanged = function(){ if (rooms.length) build(); };
})();

/* 2D particle scenes (projects). Re-runnable after a language
   switch re-renders the cards; old canvases stop on their own. */
function initProjectScenes(){
document.querySelectorAll(".project canvas:not([data-init])").forEach(function(cv){
  cv.dataset.init = "1";
  var ctx = cv.getContext("2d"), type = cv.dataset.scene, visible = false, t = Math.random() * 100;
  new IntersectionObserver(function(e){ visible = e[0].isIntersecting; }).observe(cv);
  function size(){ cv.width = cv.clientWidth * devicePixelRatio; cv.height = cv.clientHeight * devicePixelRatio; }
  size(); addEventListener("resize", size);
  (function draw(){
    if (!cv.isConnected) return;
    requestAnimationFrame(draw);
    if (!visible) return;
    t += REDUCED ? 0 : 0.012;
    var W = cv.width, H = cv.height, cx = W / 2, cy = H / 2;
    ctx.clearRect(0, 0, W, H);
    if (type === "chain"){
      /* Mini supply chain: links + packets in transit */
      var dpr = devicePixelRatio, nodes = [], nx = [0.10, 0.30, 0.50, 0.70, 0.90];
      for (var ni = 0; ni < 5; ni++)
        nodes.push({ x: W * nx[ni], y: cy + Math.sin(t * 1.4 + ni * 1.25) * H * 0.09 });
      /* secondary suppliers converging on the first link */
      for (var si = 0; si < 14; si++){
        var sx = W * 0.03 + (si % 3) * W * 0.022, sy = H * (0.16 + si * 0.052);
        ctx.strokeStyle = "rgba(255,255,255,.13)"; ctx.lineWidth = dpr;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(nodes[0].x, nodes[0].y); ctx.stroke();
        ctx.fillStyle = si % 4 === 0 ? "rgba(215,228,244,.9)" : "rgba(255,255,255,.65)";
        ctx.beginPath(); ctx.arc(sx, sy, 1.8 * dpr, 0, 6.283); ctx.fill();
      }
      /* main route */
      ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1.4 * dpr;
      ctx.beginPath();
      nodes.forEach(function(n, i){ if (i === 0) ctx.moveTo(n.x, n.y); else ctx.lineTo(n.x, n.y); });
      ctx.stroke();
      /* packets travelling link to link */
      for (var pi = 0; pi < 7; pi++){
        var u = ((t * 0.16 + pi / 7) % 1) * 4, seg = Math.min(3, Math.floor(u)), f = u - seg;
        var px = nodes[seg].x + (nodes[seg+1].x - nodes[seg].x) * f;
        var py = nodes[seg].y + (nodes[seg+1].y - nodes[seg].y) * f;
        ctx.fillStyle = pi % 3 === 0 ? "#dbe7f5" : "#ffffff";
        ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 12 * dpr;
        ctx.beginPath(); ctx.arc(px, py, 3 * dpr, 0, 6.283); ctx.fill();
        ctx.shadowBlur = 0;
      }
      /* links with a pulsing ring */
      nodes.forEach(function(n, i){
        var pulse = 1 + Math.sin(t * 2.4 - i * 1.1) * 0.16;
        ctx.strokeStyle = "rgba(185,205,230,.75)"; ctx.lineWidth = 1.4 * dpr;
        ctx.beginPath(); ctx.arc(n.x, n.y, 17 * dpr * pulse, 0, 6.283); ctx.stroke();
        ctx.fillStyle = "#0a0a0c";
        ctx.beginPath(); ctx.arc(n.x, n.y, 12.5 * dpr, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6 * dpr;
        ctx.beginPath(); ctx.arc(n.x, n.y, 12.5 * dpr, 0, 6.283); ctx.stroke();
        ctx.fillStyle = i === 4 ? "#dbe7f5" : "#ffffff";
        ctx.beginPath(); ctx.arc(n.x, n.y, 4 * dpr, 0, 6.283); ctx.fill();
      });
    } else if (type === "sphere"){
      var R = Math.min(W, H) * 0.36;
      for (var i = 0; i < 520; i++){
        var phi = Math.acos(1 - 2 * (i + 0.5) / 520), th = i * 2.39996 + t;
        var x = Math.sin(phi) * Math.cos(th), y = Math.cos(phi), z = Math.sin(phi) * Math.sin(th);
        if (z < -0.15) continue;
        var hot = x > 0.45;
        ctx.fillStyle = hot ? "rgba(215,228,244," + (0.35 + z * 0.6) + ")" : "rgba(255,255,255," + (0.25 + z * 0.65) + ")";
        var s = (1 + z * 1.6) * devicePixelRatio;
        ctx.beginPath(); ctx.arc(cx + x * R, cy + y * R * 0.92, s, 0, 6.283); ctx.fill();
      }
      ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = devicePixelRatio;
      ctx.beginPath(); ctx.ellipse(cx, cy, R * 1.35, R * 0.42, -0.35, 0, 6.283); ctx.stroke();
    } else {
      var cols = 46, rows = 16, gw = W * 0.86, gh = H * 0.62;
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++){
        var u = c / (cols - 1), v = r / (rows - 1);
        var wave = Math.sin(u * 7 + t * 2.2) * Math.cos(v * 5 - t * 1.4);
        var x2 = cx - gw / 2 + u * gw, y2 = cy - gh / 2 + v * gh + wave * H * 0.045;
        var hot2 = u > 0.72 && wave > 0.25;
        ctx.fillStyle = hot2 ? "rgba(215,228,244,.9)" : "rgba(255,255,255," + (0.3 + Math.abs(wave) * 0.55) + ")";
        ctx.beginPath(); ctx.arc(x2, y2, (1.1 + Math.abs(wave) * 1.3) * devicePixelRatio, 0, 6.283); ctx.fill();
      }
    }
  })();
});
}
initProjectScenes();
