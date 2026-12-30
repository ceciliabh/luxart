# Aplicación web

Aplicación storefront de Next.js App Router para una tienda independiente de moda.

## Experiencia visual

- `/`: campaña, favoritos de temporada y accesos por categoría.
- `/coleccion`: catálogo de muestra con filtros por categoría, talla, color y precio.
- `/producto/[slug]`: galería, descripción, variantes y disponibilidad de muestra.

El nombre de la tienda se configura con `NEXT_PUBLIC_STORE_NAME` en `apps/web/.env.local`. Si se omite, se muestra `YOUR BRAND`. Los productos e imágenes son contenido de muestra y viven en `src/lib/products.ts`.

Comandos desde la raíz del monorepo:

```powershell
npm run dev:web
npm run build:web
npm run lint:web
npm run typecheck:web
```
