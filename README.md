# Invitación de graduación — Antony Elio Ayansi Huisa

Web de invitación en **Astro** + **Bun**. Morado institucional Universidad Continental.

## Desarrollo

```bash
bun install
bun run dev
```

## Datos

Edita `src/data/invitation.ts`:

- nombre, carrera, fecha/hora
- `venue` y `address` (texto del local)
- `whatsapp` (ej. `51999888777`) para el botón de confirmación
- mensaje personalizado
- rutas de fotos

## Fotos

Pon tus imágenes en `public/fotos/`:

| Archivo   | Uso              |
|-----------|------------------|
| hero.jpg  | Portada          |
| 1.jpg–4.jpg | Galería        |

## Build

```bash
bun run build
bun run preview
```
