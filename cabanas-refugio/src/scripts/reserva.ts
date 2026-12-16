// Lógica del formulario de reserva (se ejecuta en el navegador).
// Conecta tres partes de la página:
//  - la búsqueda rápida de la portada (#busqueda), que completa el formulario,
//  - los botones "Reservar X" de cada tarjeta ([data-cabana]), que eligen la cabaña,
//  - el formulario (#reserva), que valida, calcula el total y arma el link de WhatsApp.
import { cabanas, type Cabana } from '../data/cabanas';
import { sitio } from '../data/sitio';
import { dinero, linkWhatsApp } from '../lib/formato';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

// ---- Fechas (siempre en hora local, formato yyyy-mm-dd de los <input type="date">) ----
const dosDigitos = (n: number) => String(n).padStart(2, '0');
const aISO = (d: Date) => `${d.getFullYear()}-${dosDigitos(d.getMonth() + 1)}-${dosDigitos(d.getDate())}`;
const sumarDias = (iso: string, dias: number) => {
  const [a, m, d] = iso.split('-').map(Number);
  return aISO(new Date(a, m - 1, d + dias));
};
const aFormatoAR = (iso: string) => iso.split('-').reverse().join('/');
const hoy = aISO(new Date());

// ---- Campos ----
const form = $<HTMLFormElement>('reserva');
const campo = {
  nombre: $<HTMLInputElement>('r-nombre'),
  cabana: $<HTMLSelectElement>('r-cabana'),
  ingreso: $<HTMLInputElement>('r-ingreso'),
  egreso: $<HTMLInputElement>('r-egreso'),
  adultos: $<HTMLSelectElement>('r-adultos'),
  ninos: $<HTMLSelectElement>('r-ninos'),
  mascota: $<HTMLInputElement>('r-mascota'),
  mensaje: $<HTMLTextAreaElement>('r-mensaje'),
};
const enviar = $<HTMLAnchorElement>('r-enviar');
const estado = $<HTMLParagraphElement>('r-estado');

interface Reserva {
  cabana: Cabana;
  ingreso: string;
  egreso: string;
  adultos: number;
  ninos: number;
  noches: number;
  mascota: boolean;
  nombre: string;
  mensaje: string;
}

function leer(): Reserva {
  const cabana = cabanas.find((c) => c.id === campo.cabana.value) ?? cabanas[0];
  const ingreso = campo.ingreso.value;
  const egreso = campo.egreso.value;
  const noches = ingreso && egreso ? Math.round((Date.parse(egreso) - Date.parse(ingreso)) / 86_400_000) : 0;
  return {
    cabana,
    ingreso,
    egreso,
    noches,
    adultos: Number(campo.adultos.value),
    ninos: Number(campo.ninos.value),
    mascota: campo.mascota.checked,
    nombre: campo.nombre.value.trim(),
    mensaje: campo.mensaje.value.trim(),
  };
}

/** Devuelve el primer problema encontrado, o null si la reserva es válida. */
function validar(r: Reserva): string | null {
  if (!r.nombre) return 'Escribí tu nombre para que sepamos quién consulta.';
  if (!r.ingreso || !r.egreso) return 'Elegí las fechas de ingreso y salida.';
  if (r.ingreso < hoy) return 'La fecha de ingreso ya pasó.';
  if (r.noches < 1) return 'La salida tiene que ser posterior al ingreso.';
  if (r.noches < sitio.minNoches) return `La estadía mínima es de ${sitio.minNoches} noches.`;
  if (r.adultos + r.ninos > r.cabana.capacidad)
    return `La cabaña ${r.cabana.nombre} es para hasta ${r.cabana.capacidad} personas. Elegí otra o ajustá los huéspedes.`;
  return null;
}

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

function armarMensaje(r: Reserva): string {
  const huespedes = plural(r.adultos, 'adulto', 'adultos') + (r.ninos ? `, ${plural(r.ninos, 'niño', 'niños')}` : '');
  const lineas = [
    `¡Hola! Quiero consultar disponibilidad en ${sitio.nombre}.`,
    '',
    `*Nombre:* ${r.nombre}`,
    `*Cabaña:* ${r.cabana.nombre}`,
    `*Ingreso:* ${aFormatoAR(r.ingreso)}`,
    `*Salida:* ${aFormatoAR(r.egreso)} (${plural(r.noches, 'noche', 'noches')})`,
    `*Huéspedes:* ${huespedes}`,
    `*Mascota:* ${r.mascota ? 'Sí' : 'No'}`,
    `*Total estimado:* ${dinero.format(r.noches * r.cabana.precio)}`,
  ];
  if (r.mensaje) lineas.push('', r.mensaje);
  return lineas.join('\n');
}

function mostrarEstado(texto: string, tipo: 'error' | 'ok' | '' = '') {
  estado.textContent = texto;
  estado.className = `mt-3 min-h-6 text-center text-[15px] font-bold ${tipo === 'error' ? 'text-red-700' : 'text-bosque'}`;
  estado.dataset.tipo = tipo;
}

function actualizar() {
  const r = leer();
  const conFechas = r.noches > 0;
  const total = conFechas ? r.noches * r.cabana.precio : 0;

  $('res-fechas').textContent = conFechas ? `${aFormatoAR(r.ingreso)} al ${aFormatoAR(r.egreso)}` : 'Elegí las fechas';
  $('res-noches').textContent = conFechas ? `${r.noches} × ${dinero.format(r.cabana.precio)}` : '—';
  $('res-huespedes').textContent = `${r.adultos + r.ninos} de ${r.cabana.capacidad} posibles`;
  $('res-total').textContent = conFechas ? dinero.format(total) : '—';
  $('res-sena').textContent = conFechas
    ? `Seña para confirmar (${sitio.sena * 100} %): ${dinero.format(Math.round(total * sitio.sena))}. Los precios pueden variar en temporada alta.`
    : `Estadía mínima de ${sitio.minNoches} noches.`;

  enviar.href = linkWhatsApp(armarMensaje(r));

  // Si había un error a la vista, se actualiza a medida que el usuario corrige.
  if (estado.dataset.tipo === 'error') {
    const error = validar(r);
    mostrarEstado(error ?? '', error ? 'error' : '');
  }
}

/** Cambia un campo desde código y avisa, como si lo hubiera cambiado el usuario. */
function asignar(el: HTMLInputElement | HTMLSelectElement, valor: string) {
  el.value = valor;
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

// ---- Fechas mínimas y salida sugerida ----
for (const id of ['b-ingreso', 'b-egreso', 'r-ingreso', 'r-egreso']) {
  const el = document.getElementById(id) as HTMLInputElement | null;
  if (el) el.min = hoy;
}
function sugerirSalida(ingreso: HTMLInputElement, egreso: HTMLInputElement) {
  ingreso.addEventListener('change', () => {
    const i = ingreso.value;
    if (!i) return;
    egreso.min = sumarDias(i, 1);
    if (!egreso.value || egreso.value <= i) asignar(egreso, sumarDias(i, sitio.minNoches));
  });
}
sugerirSalida(campo.ingreso, campo.egreso);

// ---- Eventos del formulario ----
form.addEventListener('input', actualizar);
form.addEventListener('change', actualizar);
form.addEventListener('submit', (e) => e.preventDefault());

enviar.addEventListener('click', (e) => {
  const error = validar(leer());
  if (error) {
    e.preventDefault();
    mostrarEstado(error, 'error');
    return;
  }
  mostrarEstado('Abrimos WhatsApp con tu mensaje listo. Confirmá el envío desde ahí.', 'ok');
});

// ---- Botones "Reservar X" de las tarjetas ----
document.querySelectorAll<HTMLElement>('[data-cabana]').forEach((boton) =>
  boton.addEventListener('click', () => asignar(campo.cabana, boton.dataset.cabana!)),
);

// ---- Búsqueda rápida de la portada ----
const busqueda = document.getElementById('busqueda') as HTMLFormElement | null;
if (busqueda) {
  const bIngreso = $<HTMLInputElement>('b-ingreso');
  const bEgreso = $<HTMLInputElement>('b-egreso');
  const bHuespedes = $<HTMLSelectElement>('b-huespedes');
  sugerirSalida(bIngreso, bEgreso);

  busqueda.addEventListener('submit', (e) => {
    e.preventDefault();
    const personas = Number(bHuespedes.value);
    if (bIngreso.value) asignar(campo.ingreso, bIngreso.value);
    if (bEgreso.value) asignar(campo.egreso, bEgreso.value);
    asignar(campo.adultos, String(personas));
    asignar(campo.ninos, '0');
    // La cabaña más chica donde entran todos.
    const adecuada = cabanas.filter((c) => c.capacidad >= personas).sort((a, b) => a.capacidad - b.capacidad)[0];
    if (adecuada) asignar(campo.cabana, adecuada.id);
    document.getElementById('reservar')!.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => campo.nombre.focus({ preventScroll: true }), 500);
  });
}

actualizar();
