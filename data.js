// Todo el contenido editable de la web vive acá. Para rebrandear otra vidriería, cambiá solo este archivo.
const CONFIG = {
  nombre: "Leiva Cristales",
  rubro: "Vidriería y cerramientos en vidrio",
  lema: ["Diseño", "Seguridad", "Calidad"],
  whatsapp: "5491100000000",            // PENDIENTE CLIENTE: número real (549 + área + número, sin + ni espacios)
  telefono: "",                          // PENDIENTE CLIENTE
  email: "",                             // PENDIENTE CLIENTE
  instagram: "vidrierialeivacristales",
  zona: "Consultanos si llegamos a tu obra.", // PENDIENTE CLIENTE: zonas de trabajo
  direccion: "",                         // PENDIENTE CLIENTE: si tienen local/taller, dirección para el mapa
  mapaEmbed: "",                         // PENDIENTE CLIENTE: src del iframe de Google Maps
  horarios: "Lunes a viernes · PENDIENTE CLIENTE",
  pin: "1234",                           // PIN del panel (demo). En producción el panel va con login real (Supabase).

  servicios: [
    { id: "barandas",  titulo: "Barandas de vidrio",       desc: "Balcones y terrazas abiertos al paisaje, con la seguridad que pide cada obra.", img: "img/terraza-baranda.webp",   precio: null, unidad: "m" },
    { id: "escaleras", titulo: "Escaleras con vidrio",     desc: "Barandas para escaleras de hormigón, madera o mármol. Transparencia que acompaña el diseño.", img: "img/escalera-flotante.webp", precio: null, unidad: "m" },
    { id: "frentes",   titulo: "Frentes y puertas de vidrio", desc: "Vidrieras y accesos para locales y comercios que se ven de punta a punta.", img: "img/frente-eminenz.webp",    precio: null, unidad: "m²" },
    { id: "mamparas",  titulo: "Mamparas de baño",         desc: "Terminaciones prolijas en negro o transparente, a medida de tu baño.", img: "img/mampara-bano.webp",      precio: null, unidad: "m²" },
    { id: "cercos",    titulo: "Cercos de pileta",         desc: "Vidrio sin obstáculos alrededor de la pileta: seguro para los chicos, lindo para el jardín.", img: "img/cerco-pileta.webp",      precio: null, unidad: "m" }
  ],

  obras: [
    { img: "img/casa-baranda-frente.webp",      titulo: "Barandas en casa de hormigón" },
    { img: "img/cerco-pileta-2.webp",           titulo: "Cerco de pileta" },
    { img: "img/escalera-flotante.webp",        titulo: "Escalera flotante con baranda" },
    { img: "img/frente-eminenz.webp",           titulo: "Frente comercial" },
    { img: "img/escalera-marmol.webp",          titulo: "Escalera de mármol" },
    { img: "img/mampara-bano.webp",             titulo: "Mampara de baño" },
    { img: "img/escalera-hormigon.webp",        titulo: "Escalera de hormigón" },
    { img: "img/terraza-baranda.webp",          titulo: "Baranda de terraza" },
    { img: "img/cerco-pileta.webp",             titulo: "Cerco de pileta" },
    { img: "img/baranda-escalera.webp",         titulo: "Baranda de escalera" },
    { img: "img/atrio-vidrio.webp",             titulo: "Doble altura con vidrio" },
    { img: "img/frente-vidrio-noche.webp",      titulo: "Puerta de vidrio" },
    { img: "img/escalera-madera.webp",          titulo: "Escalera de madera" },
    { img: "img/escalera-flotante-2.webp",      titulo: "Escalera con peldaños de madera" },
    { img: "img/escalera-vidrio-hormigon.webp", titulo: "Baranda en escalera de hormigón" },
    { img: "img/cerco-pileta-3.webp",           titulo: "Cerco de pileta" },
    { img: "img/casa-balcones.webp",            titulo: "Balcones con baranda" },
    { img: "img/frente-perfumeria.webp",        titulo: "Frente de local" }
  ],

  pilares: [
    { t: "Seguridad en cada proyecto", d: "Pensamos cada colocación para que sea firme y duradera." },
    { t: "Tecnología de vanguardia",   d: "Medimos, cortamos e instalamos con precisión." },
    { t: "Calidad que se ve",          d: "Terminaciones prolijas que se notan desde el primer día." },
    { t: "Diseños que inspiran",       d: "Vidrio que suma luz y estilo a cada espacio." }
  ],

  pasos: [
    { t: "Mandanos una foto", d: "Una foto de tu balcón, escalera o local y contanos en qué etapa está la obra." },
    { t: "Empezamos antes de tener medidas", d: "Aunque la obra esté en proceso, podés consultar y planificar con tiempo." },
    { t: "Medimos, fabricamos e instalamos", d: "Te pasamos el presupuesto y nos ocupamos del resto." }
  ]
};
