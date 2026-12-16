import type { ImageMetadata } from 'astro';

// Carga todas las imágenes de src/assets/img para usarlas por nombre de archivo.
// Así, en los datos alcanza con escribir 'cabana-roble.jpg'.
const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/img/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

export function imagen(nombre: string): ImageMetadata {
  const encontrada = archivos[`../assets/img/${nombre}`];
  if (!encontrada) throw new Error(`No existe la imagen src/assets/img/${nombre}`);
  return encontrada.default;
}
