// Datos generales del complejo. Para adaptar el sitio a otro cliente, empezá por acá.
// Todo es ficticio: es un sitio de demostración.

export const sitio = {
  nombre: 'Refugio del Bosque',
  descripcion:
    'Cuatro cabañas entre árboles a 5 km de Villa General Belgrano, Córdoba. Pileta, parrillas y reservas directas por WhatsApp.',

  // WhatsApp: solo números, con código de país (54), 9 y código de área, sin el 0 ni el 15.
  whatsapp: '5493546000000',
  whatsappVisible: '+54 9 3546 00-0000',
  email: 'hola@refugiodelbosque.com.ar',
  instagram: 'refugiodelbosque.cabanas',
  instagramUrl: 'https://www.instagram.com/',

  direccion: 'Camino a Los Reartes km 4,5',
  localidad: 'Villa General Belgrano, Córdoba',
  mapaUrl: 'https://www.google.com/maps/search/?api=1&query=Villa+General+Belgrano+Cordoba',
  mapaEmbed: 'https://www.google.com/maps?q=Villa+General+Belgrano,+Cordoba&z=12&output=embed',
  horarioAtencion: 'Todos los días de 9 a 20 h',

  // Reglas de reserva
  checkIn: '14 h',
  checkOut: '10 h',
  minNoches: 2,
  sena: 0.3, // 30 %
};

export const distancias = [
  { lugar: 'Centro de Villa General Belgrano', valor: '5 km' },
  { lugar: 'Arroyo El Sauce (balneario)', valor: '1,2 km' },
  { lugar: 'La Cumbrecita', valor: '35 km' },
  { lugar: 'Aeropuerto de Córdoba', valor: '95 km' },
];
