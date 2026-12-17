// Explicación de cada zona de conflicto ("¿Qué está pasando?"), para la ficha del Radar.
// Solo antecedentes de contexto bien establecidos por fuentes abiertas (CFR Global Conflict Tracker,
// International Crisis Group, Noticias ONU). Sin cifras que cambian a diario: lo de hoy sale de las noticias.
// Revisar junto con conflicts.ts al menos una vez al mes.

export interface ConflictContext {
  /** Qué es el conflicto y cómo empezó, en 2–3 frases. */
  resumen: string;
  /** Claves para entenderlo. */
  claves: string[];
  /** Qué vigilar. */
  vigilar: string;
}

export const CONFLICT_CONTEXT: Record<string, ConflictContext> = {
  "rusia-ucrania": {
    resumen:
      "Rusia lanzó una invasión a gran escala de Ucrania en febrero de 2022, ocho años después de anexarse Crimea y de apoyar a separatistas armados en el Donbás (2014). La guerra se convirtió en un conflicto de desgaste con un frente de cientos de kilómetros en el este y el sur de Ucrania.",
    claves: [
      "Rusia controla parte de las regiones de Donetsk, Luhansk, Zaporiyia y Jersón, además de Crimea.",
      "Ambos bandos usan drones y misiles de forma masiva contra posiciones militares, infraestructura energética y ciudades.",
      "Ucrania depende de la ayuda militar y financiera de Estados Unidos y Europa; Rusia está bajo amplias sanciones occidentales.",
      "Los intentos de negociación no han logrado un alto el fuego general; los canjes de prisioneros son de los pocos acuerdos que se cumplen.",
    ],
    vigilar: "Ataques a la red eléctrica en invierno, avances en el Donbás, negociaciones y continuidad de la ayuda occidental.",
  },
  "iran-eeuu-israel": {
    resumen:
      "La rivalidad entre Irán, Israel y Estados Unidos, centrada en el programa nuclear iraní y la red de aliados armados de Teherán en la región, escaló en 2026 a una guerra abierta. El estrecho de Ormuz, por donde pasa una parte clave del petróleo mundial, quedó en el centro del conflicto.",
    claves: [
      "Israel y Estados Unidos consideran el programa nuclear iraní una amenaza; Irán afirma que es de uso civil.",
      "Irán ha respondido con misiles, drones y ataques o amenazas contra buques en el Golfo y Ormuz.",
      "El conflicto mueve el precio del petróleo y afecta a México vía gasolinas, inflación y mercados.",
    ],
    vigilar: "Tráfico de buques en Ormuz, precio del crudo, ataques a bases en el Golfo y cualquier intento de tregua.",
  },
  gaza: {
    resumen:
      "El ataque de Hamás contra Israel del 7 de octubre de 2023 desató una ofensiva israelí sobre la Franja de Gaza que dejó una devastación masiva y una grave crisis humanitaria. Desde entonces ha habido treguas e intercambios de rehenes y prisioneros, pero la violencia no ha cesado del todo.",
    claves: [
      "Gaza es un territorio palestino de unos 365 km² con más de dos millones de habitantes, gobernado por Hamás desde 2007.",
      "La ONU y organizaciones humanitarias han advertido de hambre y desplazamiento de la mayoría de la población.",
      "Egipto, Catar y Estados Unidos han mediado los altos el fuego.",
    ],
    vigilar: "Cumplimiento del alto el fuego, entrada de ayuda humanitaria y quién gobierna Gaza en la posguerra.",
  },
  "israel-libano": {
    resumen:
      "Hezbolá, milicia y partido chií libanés aliado de Irán, abrió un frente contra Israel en octubre de 2023 en apoyo a Hamás. El intercambio de fuego escaló en 2024 con una ofensiva israelí en el sur del Líbano, y después se pactó un alto el fuego que ambos acusan al otro de violar.",
    claves: [
      "Hezbolá es la fuerza armada no estatal más poderosa de la región.",
      "La frontera entre ambos países está vigilada por una misión de paz de la ONU (FINUL).",
      "Decenas de miles de personas de ambos lados de la frontera han tenido que dejar sus casas.",
    ],
    vigilar: "Ataques en el sur del Líbano, desarme de Hezbolá y su relación con la guerra con Irán.",
  },
  yemen: {
    resumen:
      "Los hutíes, movimiento armado del norte de Yemen apoyado por Irán, tomaron la capital, Saná, en 2014. En 2015 intervino una coalición encabezada por Arabia Saudita a favor del gobierno reconocido internacionalmente, y el país vivió una de las peores crisis humanitarias del mundo.",
    claves: [
      "El país está dividido: los hutíes controlan el norte y Saná; el gobierno y sus aliados, el sur y el este.",
      "Desde 2023 los hutíes atacan buques en el mar Rojo y lanzan misiles y drones contra Israel y Arabia Saudita.",
      "Tras una tregua de facto desde 2022, los combates se reanudaron en 2026.",
    ],
    vigilar: "Ataques en el mar Rojo y contra Arabia Saudita, y la situación humanitaria.",
  },
  siria: {
    resumen:
      "La guerra civil que empezó en 2011 tras la represión de protestas contra Bashar al Asad terminó con su caída en diciembre de 2024, cuando una ofensiva rebelde tomó Damasco. Un nuevo gobierno intenta controlar el país mientras persisten células del Estado Islámico y tensiones con minorías.",
    claves: [
      "La guerra dejó cientos de miles de muertos y millones de refugiados.",
      "Israel mantiene presencia militar en el sur y ataca objetivos en territorio sirio.",
      "Las fuerzas kurdas del noreste negocian su integración con el gobierno central.",
    ],
    vigilar: "Ataques del Estado Islámico, violencia contra minorías y el regreso de refugiados.",
  },
  sudan: {
    resumen:
      "En abril de 2023 estalló la guerra entre el ejército sudanés y las Fuerzas de Apoyo Rápido (RSF), dos grupos que antes compartían el poder tras el golpe de 2021. La ONU la considera una de las peores crisis humanitarias y de desplazamiento del mundo.",
    claves: [
      "Los combates empezaron en Jartum y se extendieron a Darfur y Kordofán.",
      "Las RSF son acusadas por la ONU y organizaciones de derechos humanos de atrocidades contra civiles en Darfur.",
      "Hay hambruna confirmada en varias zonas y millones de desplazados dentro y fuera del país.",
    ],
    vigilar: "Ataques a ciudades de Darfur y Kordofán, acceso humanitario y esfuerzos de mediación.",
  },
  "sudan-del-sur": {
    resumen:
      "Sudán del Sur, independiente desde 2011, cayó en guerra civil en 2013 por la rivalidad entre el presidente Salva Kiir y su exvicepresidente Riek Machar. Un acuerdo de paz de 2018 formó un gobierno de unidad, pero la violencia y la tensión política han vuelto a crecer.",
    claves: [
      "La rivalidad tiene también un componente étnico (dinka y nuer).",
      "Es uno de los países más pobres del mundo pese a tener petróleo.",
      "La ONU mantiene una misión de paz (UNMISS).",
    ],
    vigilar: "Choques entre el ejército y fuerzas leales a Machar, y el calendario electoral.",
  },
  sahel: {
    resumen:
      "Desde 2012, grupos yihadistas ligados a Al Qaeda (JNIM) y al Estado Islámico se han extendido desde el norte de Malí hacia Burkina Faso y Níger. Los golpes militares en los tres países expulsaron a las tropas francesas y acercaron a sus gobiernos a Rusia.",
    claves: [
      "Malí, Burkina Faso y Níger formaron la Alianza de Estados del Sahel y salieron de la CEDEAO.",
      "Los grupos armados controlan zonas rurales y bloquean carreteras y ciudades.",
      "Hay denuncias de abusos contra civiles tanto de yihadistas como de fuerzas estatales y aliados.",
    ],
    vigilar: "Bloqueos a ciudades, ataques en las capitales y expansión hacia los países costeros de África occidental.",
  },
  "rd-congo": {
    resumen:
      "El este de la República Democrática del Congo vive décadas de violencia de grupos armados por el control de tierras y minerales. Desde 2022 el grupo rebelde M23, que la ONU señala como respaldado por Ruanda, avanzó y en 2025 tomó las ciudades de Goma y Bukavu.",
    claves: [
      "La región es rica en minerales clave para la electrónica, como coltán, estaño y oro.",
      "Ruanda niega apoyar al M23 y acusa a Kinsasa de colaborar con milicias hostiles a Ruanda.",
      "Estados Unidos y Catar han mediado acuerdos que no han frenado del todo los combates.",
    ],
    vigilar: "Cumplimiento de los acuerdos de paz, combates alrededor de Goma y Bukavu, y la crisis de desplazados.",
  },
  etiopia: {
    resumen:
      "Tras la guerra de Tigré (2020–2022), que terminó con el acuerdo de Pretoria, Etiopía enfrenta nuevas tensiones: la insurgencia de las milicias Fano en la región de Amhara desde 2023 y divisiones dentro de Tigré.",
    claves: [
      "Etiopía es el segundo país más poblado de África y un actor clave en el Cuerno de África.",
      "Las tensiones con Eritrea y el acceso al mar Rojo elevan el riesgo de un conflicto regional.",
      "La ONU y ONG han documentado abusos graves contra civiles en las distintas guerras.",
    ],
    vigilar: "Combates en Amhara, tensiones en Tigré y la relación con Eritrea.",
  },
  somalia: {
    resumen:
      "Al Shabab, grupo yihadista afiliado a Al Qaeda, combate al gobierno federal somalí desde 2006 y controla amplias zonas rurales del centro y sur del país. Una misión de la Unión Africana apoya al gobierno.",
    claves: [
      "Al Shabab comete atentados en Mogadiscio y en países vecinos como Kenia.",
      "Estados Unidos realiza ataques aéreos contra Al Shabab y el Estado Islámico en Somalia.",
      "Las disputas entre el gobierno federal y los estados regionales debilitan la lucha contra el grupo.",
    ],
    vigilar: "Ofensivas de Al Shabab, financiación de la misión africana y elecciones.",
  },
  nigeria: {
    resumen:
      "En el noreste de Nigeria, Boko Haram y su escisión, el Estado Islámico en África Occidental (ISWAP), mantienen una insurgencia desde 2009. En el noroeste, bandas armadas cometen secuestros masivos y ataques a aldeas.",
    claves: [
      "Nigeria es el país más poblado de África y su mayor productor de petróleo.",
      "Los secuestros de estudiantes y viajeros para cobrar rescate son frecuentes.",
      "Los choques entre agricultores y pastores en el centro del país añaden violencia.",
    ],
    vigilar: "Secuestros masivos, ataques del ISWAP y operaciones del ejército.",
  },
  rca: {
    resumen:
      "La República Centroafricana vive inestabilidad desde que una coalición rebelde tomó el poder en 2013, lo que desató violencia entre milicias. El gobierno cuenta con el apoyo de una misión de paz de la ONU y de fuerzas rusas.",
    claves: [
      "Gran parte del territorio sigue fuera del control efectivo del Estado.",
      "Los grupos armados se financian con minas de oro y diamantes.",
      "Es uno de los países con peores indicadores humanitarios del mundo.",
    ],
    vigilar: "Acuerdos de desarme con grupos armados y la presencia extranjera.",
  },
  "cabo-delgado": {
    resumen:
      "Desde 2017, insurgentes vinculados al Estado Islámico atacan la provincia de Cabo Delgado, en el norte de Mozambique, donde hay grandes proyectos de gas natural. Tropas de Ruanda apoyan al ejército mozambiqueño desde 2021.",
    claves: [
      "Los ataques frenaron un megaproyecto de gas natural licuado de miles de millones de dólares.",
      "La pobreza y la marginación de la región alimentan el reclutamiento.",
      "Cientos de miles de personas han sido desplazadas.",
    ],
    vigilar: "Ataques a poblados y a la zona de los proyectos de gas.",
  },
  myanmar: {
    resumen:
      "El golpe militar de febrero de 2021 derrocó al gobierno electo y desató una guerra civil entre la junta y una amplia oposición armada: milicias prodemocracia y ejércitos de minorías étnicas.",
    claves: [
      "La resistencia ha tomado territorio en zonas fronterizas desde finales de 2023.",
      "La junta recurre a bombardeos aéreos que afectan a civiles.",
      "China tiene influencia sobre varios grupos armados de la frontera.",
    ],
    vigilar: "Combates en zonas fronterizas, bombardeos y elecciones organizadas por la junta.",
  },
  "pakistan-afganistan": {
    resumen:
      "Pakistán acusa al gobierno talibán de Afganistán de dar refugio al Tehrik-i-Taliban Pakistan (TTP), grupo armado que ataca a fuerzas de seguridad paquistaníes. Las tensiones derivaron en enfrentamientos fronterizos y ataques aéreos desde 2025.",
    claves: [
      "El TTP comparte ideología con los talibanes afganos pero es un grupo distinto.",
      "La frontera (línea Durand) nunca ha sido reconocida plenamente por Afganistán.",
      "Pakistán ha expulsado a cientos de miles de afganos que vivían en su territorio.",
    ],
    vigilar: "Choques en la frontera, atentados del TTP y mediaciones regionales.",
  },
  "tailandia-camboya": {
    resumen:
      "Tailandia y Camboya disputan desde hace décadas zonas de su frontera con templos antiguos. En 2025 la disputa escaló a combates con artillería y desplazados de ambos lados, seguidos de un alto el fuego frágil.",
    claves: [
      "El templo de Preah Vihear ya provocó choques entre 2008 y 2011.",
      "Malasia y Estados Unidos mediaron el cese de hostilidades.",
    ],
    vigilar: "Violaciones al alto el fuego y negociaciones sobre la frontera.",
  },
  colombia: {
    resumen:
      "Colombia vive un conflicto armado desde 1964. El acuerdo de paz de 2016 desmovilizó a la mayoría de las FARC, pero el ELN, disidencias de las FARC y grupos criminales como el Clan del Golfo se disputan territorios y economías ilegales, sobre todo la cocaína.",
    claves: [
      "Colombia es el mayor productor de cocaína del mundo, según la ONU.",
      "La política de 'paz total' abrió diálogos con varios grupos, con resultados limitados.",
      "Regiones como el Catatumbo, Cauca y Antioquia concentran la violencia.",
    ],
    vigilar: "Combates entre grupos armados, desplazamientos y la relación con el narcotráfico que llega a México.",
  },
  haiti: {
    resumen:
      "Tras el asesinato del presidente Jovenel Moïse en 2021, las pandillas armadas ampliaron su control sobre Puerto Príncipe y sus alrededores. El Estado haitiano casi no tiene presencia en amplias zonas, y la ONU autorizó una fuerza internacional para apoyar a la policía.",
    claves: [
      "Las pandillas controlan la mayor parte de la capital y rutas clave del país.",
      "La violencia ha provocado un número récord de desplazados internos, según la ONU.",
      "Las armas de las pandillas llegan en buena parte de contrabando desde Estados Unidos.",
    ],
    vigilar: "Operaciones de la fuerza internacional, secuestros, desplazados y la transición política.",
  },
};
