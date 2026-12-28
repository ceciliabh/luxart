# Arquitectura del sistema

## Vista de alto nivel

```mermaid
flowchart LR
  Browser[Navegador] --> Web[Next.js App Router]
  Web --> API[FastAPI modular]
  API --> DB[(PostgreSQL compartido)]
  API --> Migrations[Alembic]
```

## Componentes

- `apps/web`: Next.js, React, TypeScript estricto, Tailwind CSS, shadcn/ui y Lucide.
- `apps/api`: FastAPI con configuración Pydantic, SQLAlchemy 2 y módulos independientes.
- `packages/ui`, `packages/types`, `packages/shared`: espacios para compartir presentación, contratos TypeScript y utilidades cuando haya un caso real de reutilización.
- `infrastructure`: configuración opcional de PostgreSQL local con Docker Compose.
- `docs`: reglas del producto y decisiones técnicas.

## Decisiones

- **Monorepo npm workspaces:** un lockfile y comandos comunes para el frontend, con dependencias Python aisladas en `apps/api`.
- **Backend separado:** el navegador no accede a PostgreSQL y la API concentra reglas de negocio y acceso a datos.
- **Monolito modular:** módulos FastAPI por capacidad de negocio; no se separa en microservicios en esta etapa.
- **SQLAlchemy síncrono:** suficiente para un arranque simple; se revisará con carga y necesidades concretas.
- **Configuración por entorno:** Pydantic Settings carga `apps/api/.env` y variables del proceso. Next.js usa `apps/web/.env.local` si se requiere una configuración local.
- **Migraciones explícitas:** Alembic usa la metadata declarativa y no crea tablas automáticamente al arrancar.

## Límites

La portada y `GET /health` son los únicos endpoints funcionales. La base no verifica conectividad PostgreSQL al arrancar. La conexión se realiza cuando una operación de datos o una migración la necesita.
