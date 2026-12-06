// @ts-check
import { defineConfig } from 'astro/config';

// URL pública (https://...) para que WhatsApp arme la vista previa.
// Sin esto, el build usa localhost y el enlace no muestra la imagen.
const site = process.env.SITE;

// https://astro.build/config
export default defineConfig({
  ...(site ? { site } : {}),
});
