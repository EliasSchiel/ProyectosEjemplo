// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Cuando tengas el dominio definitivo, ponelo acá (sirve para el sitemap y las etiquetas para redes).
  // site: 'https://www.refugiodelbosque.com.ar',
  vite: {
    plugins: [tailwindcss()],
  },
});
