export type PaletteId = 'azul' | 'rosa' | 'esmeralda' | 'beige';

export interface PaletteOption {
  id: PaletteId;
  name: string;
  description: string;
  swatches: [string, string, string];
}

export interface TimelineMoment {
  year: string;
  title: string;
  description: string;
}

export interface VenueInfo {
  id: 'ceremonia' | 'banquete';
  role: string;
  name: string;
  time: string;
  dateLabel: string;
  address: string;
  city: string;
  note: string;
  mapsUrl: string;
  image: string;
  imageAlt: string;
  icsStart: string;
  icsEnd: string;
}

export interface ProgramItem {
  time: string;
  title: string;
  location: string;
  description: string;
}

export interface BusRoute {
  direction: string;
  schedule: string;
  stops: string[];
  note: string;
}

export interface HotelOption {
  name: string;
  distance: string;
  priceRange: string;
  promoCode: string;
  description: string;
  websiteUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  aspect: string;
  featured?: boolean;
}

export interface RsvpCompanion {
  name: string;
  menu: 'Carne' | 'Pescado' | 'Vegetariano' | 'Vegano' | 'Infantil';
  allergies: string;
}

export interface RsvpEntry {
  id: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  attending: boolean;
  preboda: boolean;
  menu: 'Carne' | 'Pescado' | 'Vegetariano' | 'Vegano' | 'Infantil';
  allergies: string;
  busNeeded: boolean;
  busStop: string;
  companions: RsvpCompanion[];
  songRequest: string;
  message: string;
}

export const WEDDING_IMAGES = {
  heroFlorals: '/src/assets/images/aquarelle_hero_florals_1798370115398.jpg',
  heroCouplePhoto: '/src/assets/images/hero_couple_editorial_photo_1798371500537.jpg',
  heroCoupleSplash: '/src/assets/images/hero_couple_splash_1798371373676.jpg',
  watercolorBurst: '/src/assets/images/watercolor_burst_wash_1798371374491.jpg',
  envelopeClosed: '/src/assets/images/envelope_real_closed_1798372789229.jpg',
  envelopeOpen: '/src/assets/images/envelope_real_open_1798372789338.jpg',
  vintagePaper: '/src/assets/images/vintage_paper_texture_1798373030799.jpg',
  vintageWaxSeal: '/src/assets/images/vintage_wax_seal_photo_1798373030965.jpg',
  venueFinca: '/src/assets/images/aquarelle_venue_finca_1798370115932.jpg',
  coupleSketch: '/src/assets/images/aquarelle_couple_sketch_1798370116820.jpg',
  dressCode: '/src/assets/images/aquarelle_dress_code_1798370116539.jpg',
  gardenBanquet: '/src/assets/images/aquarelle_garden_banquet_1798370118007.jpg',
  chapelCeremony: '/src/assets/images/aquarelle_chapel_ceremony_1798370117511.jpg',
} as const;

export const COUPLE = {
  bride: 'Camila',
  groom: 'Mateo',
  monogram: 'Camila & Mateo',
  dateISO: '2027-09-20T13:00:00+02:00',
  dateReadable: '20 de septiembre de 2027',
  dayOfWeek: 'Sábado',
  city: 'Segovia',
  venueShort: 'Finca Los Olivos',
  rsvpDeadline: '1 de agosto de 2027',
  contactEmail: 'hola@camilaymateo.es',
  contactPhoneBride: '+34 000 000 000',
  contactPhoneGroom: '+34 000 000 000',
};

export const PALETTE_OPTIONS: PaletteOption[] = [
  {
    id: 'azul',
    name: 'Azul',
    description: 'Azul empolvado y bruma',
    swatches: ['#6E8FA3', '#8FB0C2', '#C7B299'],
  },
  {
    id: 'rosa',
    name: 'Rosa',
    description: 'Rosa empolvado y salvia',
    swatches: ['#C68989', '#DFB6B6', '#98A58D'],
  },
  {
    id: 'esmeralda',
    name: 'Esmeralda',
    description: 'Verde esmeralda y olivo',
    swatches: ['#4F7F6E', '#8AA696', '#C7B299'],
  },
  {
    id: 'beige',
    name: 'Beige',
    description: 'Arena cálida y champán',
    swatches: ['#A88D73', '#C9B59E', '#8FA088'],
  },
];

export const STORY_MOMENTS: TimelineMoment[] = [
  {
    year: '2020',
    title: 'El primer encuentro',
    description:
      'Nos cruzamos en una pequeña librería del barrio de Chamberí buscando el mismo atlas de viaje. Lo que empezó como un café improvisado terminó siendo una conversación de cuatro horas.',
  },
  {
    year: '2023',
    title: 'Nuestra primera casa',
    description:
      'Entre cajas de libros, macetas de olivo en la terraza y cenas a medio montar, descubrimos que el lugar favorito de ambos es sencillamente donde estemos juntos.',
  },
  {
    year: '2026',
    title: 'La pedida en Menorca',
    description:
      'Al caer la tarde frente a una cala tranquila y sin más testigos que la brisa del Mediterráneo, dijimos que sí a compartir el próximo capítulo rodeados de nuestra gente.',
  },
];

export const VENUES: VenueInfo[] = [
  {
    id: 'ceremonia',
    role: 'Ceremonia',
    name: 'Ermita de San Miguel',
    time: '13:00 h',
    dateLabel: 'Sábado, 20 de septiembre de 2027',
    address: 'Camino de la Alameda, 14',
    city: '40003 Segovia',
    note: 'Aconsejamos llegar quince minutos antes para acomodarse con calma. Hay aparcamiento privado junto al jardín norte.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Segovia+Spain+Ermita',
    image: WEDDING_IMAGES.chapelCeremony,
    imageAlt: 'Ilustración en acuarela de la entrada de piedra de la Ermita de San Miguel decorada con rosas blancas y olivo',
    icsStart: '20270920T110000Z',
    icsEnd: '20270920T121500Z',
  },
  {
    id: 'banquete',
    role: 'Celebración',
    name: 'Finca Los Olivos',
    time: '14:30 h',
    dateLabel: 'Sábado, 20 de septiembre de 2027',
    address: 'Carretera de Revenga, km 4',
    city: '40195 Segovia',
    note: 'El cóctel se servirá al aire libre entre los olivos centenarios, seguido del banquete y la fiesta bajo las guirnaldas.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Finca+Los+Olivos+Segovia+Spain',
    image: WEDDING_IMAGES.gardenBanquet,
    imageAlt: 'Ilustración en acuarela del banquete al aire libre bajo los olivos con velas y flores blancas',
    icsStart: '20270920T123000Z',
    icsEnd: '20270921T013000Z',
  },
];

export const PROGRAM_ITEMS: ProgramItem[] = [
  {
    time: '12:30',
    title: 'Recepción de invitados',
    location: 'Ermita de San Miguel',
    description: 'Bienvenida en el patio empedrado con limonada fresca y agua aromatizada.',
  },
  {
    time: '13:00',
    title: 'Ceremonia',
    location: 'Jardín de la Ermita',
    description: 'El momento más esperado. Prometemos brevedad, música de cuerda y alguna lágrima.',
  },
  {
    time: '14:30',
    title: 'Cóctel de bienvenida',
    location: 'Terraza de los Olivos',
    description: 'Aperitivos de la sierra, vinos de la tierra y brindis inaugural al sol.',
  },
  {
    time: '16:15',
    title: 'Banquete',
    location: 'Pérgola del Jardín',
    description: 'Comida larga y sin prisas bajo mesas vestidas en lino natural y velas.',
  },
  {
    time: '19:00',
    title: 'Tarta y primer baile',
    location: 'Patio de la Fuente',
    description: 'Un brindis dulce al atardecer y el pistoletazo de salida a la pista de baile.',
  },
  {
    time: '19:45',
    title: 'Fiesta y música en directo',
    location: 'Invernadero de Cristal',
    description: 'Barra libre, banda en vivo y todas las canciones que nos propongáis en el RSVP.',
  },
  {
    time: '00:30',
    title: 'Recena y autobuses',
    location: 'Salida principal',
    description: 'Chocolate caliente, brioches y regreso escalonado al centro de Segovia.',
  },
];

export const DRESS_CODE_SWATCHES = [
  {name: 'Salvia', hex: '#94A690'},
  {name: 'Azul bruma', hex: '#8CA7B8'},
  {name: 'Arena', hex: '#D3C5B4'},
  {name: 'Terracota suave', hex: '#C69C86'},
  {name: 'Piedra cálida', hex: '#A9A29A'},
];

export const BUS_ROUTES: BusRoute[] = [
  {
    direction: 'Ida',
    schedule: '12:00 h y 12:15 h',
    stops: [
      'Plaza Mayor (frente a la estatua de Juan Bravo)',
      'Estación de AVE Segovia-Guiomar (12:15 h)',
      'Llegada directa a la Ermita de San Miguel',
    ],
    note: 'Después de la ceremonia habrá lanzaderas continuas hasta Finca Los Olivos (8 minutos).',
  },
  {
    direction: 'Vuelta',
    schedule: '23:30 h · 01:30 h · 03:00 h',
    stops: [
      'Salida desde la puerta principal de Finca Los Olivos',
      'Parada intermedia en Hotel Parador / Avenida del Acueducto',
      'Última parada en Plaza Mayor',
    ],
    note: 'Indica si necesitas plaza en el formulario de confirmación para poder dimensionar los autobuses.',
  },
];

export const HOTELS: HotelOption[] = [
  {
    name: 'Hotel Palacio del Azoguejo',
    distance: 'A 10 min en coche',
    priceRange: '145 € – 190 € / noche',
    promoCode: 'CAMILAYMATEO15',
    description:
      'Casona restaurada con habitaciones luminosas y desayuno incluido. 15% de descuento reservando antes de julio.',
    websiteUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Acueducto+Segovia',
  },
  {
    name: 'Posada de la Albuera',
    distance: 'A 6 min en coche',
    priceRange: '110 € – 145 € / noche',
    promoCode: 'BODACM27',
    description:
      'Hotel boutique de doce habitaciones con patio ajardinado, perfecto para familias y grupos pequeños.',
    websiteUrl: 'https://www.google.com/maps/search/?api=1&query=Posada+Segovia+Spain',
  },
  {
    name: 'Parador de Segovia',
    distance: 'A 12 min en coche',
    priceRange: '165 € – 220 € / noche',
    promoCode: 'OLIVOS2027',
    description:
      'Vistas panorámicas sobre la ciudad y piscina exterior. Parada de nuestro autobús de vuelta.',
    websiteUrl: 'https://www.google.com/maps/search/?api=1&query=Parador+de+Segovia',
  },
];

export const PREBODA_INFO = {
  title: 'Copas de bienvenida',
  date: 'Viernes, 19 de septiembre de 2027 · 20:00 h',
  place: 'Terraza El Mirador, Calle Real 28, Segovia',
  dress: 'Arreglado informal (traed una chaqueta ligera para el anochecer)',
  description:
    'Para los que lleguéis el viernes con ganas de empezar a brindar, nos encantará recibiros en una velada relajada con tapas y vinos antes del gran día.',
};

export const GIFT_INFO = {
  iban: 'ES00 0000 0000 0000 0000 0000',
  holder: 'Camila Navarro & Mateo Salgado',
  bank: 'CaixaBank',
  bizum: '+34 000 000 000',
  honeymoon: 'Japón y Maldivas · Octubre de 2027',
  message:
    'Vuestra compañía es el mejor regalo que podríamos recibir. Si aun así deseáis tener un detalle con nosotros, nos ayudará a construir nuestro viaje de novios.',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'finca',
    title: 'Finca Los Olivos',
    caption: 'La fachada de piedra donde celebraremos el sí quiero',
    image: WEDDING_IMAGES.venueFinca,
    alt: 'Acuarela arquitectónica de Finca Los Olivos rodeada de olivos y cipreses',
    aspect: 'aspect-[16/10]',
    featured: true,
  },
  {
    id: 'pareja',
    title: 'Camino entre olivos',
    caption: 'Una acuarela para guardar el comienzo de nuestra historia',
    image: WEDDING_IMAGES.coupleSketch,
    alt: 'Ilustración en acuarela de Camila y Mateo caminando de la mano',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'ermita',
    title: 'Puerta de la Ermita',
    caption: 'Rosas blancas y ramas de olivo dando la bienvenida',
    image: WEDDING_IMAGES.chapelCeremony,
    alt: 'Acuarela de la puerta de la Ermita de San Miguel',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'banquete',
    title: 'Cena bajo guirnaldas',
    caption: 'Velas, lino natural y sobremesa al aire libre',
    image: WEDDING_IMAGES.gardenBanquet,
    alt: 'Acuarela de mesa larga iluminada bajo los olivos',
    aspect: 'aspect-[4/3]',
  },
];

export const BUS_STOP_OPTIONS = [
  'Plaza Mayor (12:00 h)',
  'Estación AVE Segovia-Guiomar (12:15 h)',
  'Solo vuelta (Finca Los Olivos → Centro)',
];
