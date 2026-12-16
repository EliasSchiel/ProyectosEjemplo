// Cabañas del complejo. Agregar, quitar o editar una cabaña acá actualiza
// las tarjetas, el selector del formulario y el cálculo de la reserva.
// `foto` es el nombre del archivo dentro de src/assets/img/.

export interface Cabana {
  id: string;
  nombre: string;
  capacidad: number;
  precio: number; // por noche, en pesos
  m2: number;
  ambientes: string;
  resumen: string;
  destacados: { icono: string; texto: string }[];
  foto: string;
}

export const cabanas: Cabana[] = [
  {
    id: 'roble',
    nombre: 'Roble',
    capacidad: 2,
    precio: 85000,
    m2: 36,
    ambientes: 'Monoambiente',
    resumen: 'Íntima y rodeada de árboles. Pensada para escapadas en pareja, con deck privado y hogar a leña.',
    destacados: [
      { icono: 'cama', texto: 'Cama queen' },
      { icono: 'fuego', texto: 'Hogar a leña' },
      { icono: 'deck', texto: 'Deck privado' },
    ],
    foto: 'cabana-roble.jpg',
  },
  {
    id: 'arrayan',
    nombre: 'Arrayán',
    capacidad: 4,
    precio: 125000,
    m2: 54,
    ambientes: '1 dormitorio y living con sofá cama',
    resumen: 'Amplia y luminosa, con galería techada y parrilla propia. La elegida por familias chicas.',
    destacados: [
      { icono: 'parrilla', texto: 'Parrilla propia' },
      { icono: 'cocina', texto: 'Cocina completa' },
      { icono: 'deck', texto: 'Galería techada' },
    ],
    foto: 'cabana-arrayan.jpg',
  },
  {
    id: 'cipres',
    nombre: 'Ciprés',
    capacidad: 4,
    precio: 135000,
    m2: 58,
    ambientes: '2 dormitorios',
    resumen: 'Dos dormitorios separados y una galería que da al jardín. Cómoda para dos parejas o una familia con chicos grandes.',
    destacados: [
      { icono: 'cama', texto: 'Dos dormitorios' },
      { icono: 'termometro', texto: 'Aire acondicionado' },
      { icono: 'auto', texto: 'Cochera cubierta' },
    ],
    foto: 'cabana-cipres.jpg',
  },
  {
    id: 'alamo',
    nombre: 'Álamo',
    capacidad: 6,
    precio: 180000,
    m2: 86,
    ambientes: '2 dormitorios y entrepiso',
    resumen: 'La más grande del complejo, con quincho privado para comer adentro cuando refresca.',
    destacados: [
      { icono: 'parrilla', texto: 'Quincho privado' },
      { icono: 'ducha', texto: 'Dos baños' },
      { icono: 'arbol', texto: 'Vista al bosque' },
    ],
    foto: 'cabana-alamo.jpg',
  },
];
