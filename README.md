# Fashion SaaS

Monorepo inicial para una plataforma white label multi-tenant de tiendas independientes.

## Requisitos

- Node.js 22 o compatible.
- Python 3.12 o compatible (la base también funciona con Python 3.13).
- PostgreSQL 16 para ejecutar migraciones o futuras funciones de datos. Opcionalmente se puede iniciar con Docker Compose.

## Desarrollo local

1. Instala dependencias web desde la raíz:

   ```powershell
   npm install
   ```

2. Prepara el entorno del API:

   ```powershell
   cd apps/api
   py -3 -m venv .venv
   .\.venv\Scripts\Activate.ps1
   python -m pip install -e ".[dev]"
   Copy-Item .env.example .env
   cd ../..
   ```

3. Opcionalmente inicia PostgreSQL local:

   ```powershell
   docker compose -f infrastructure/compose.yaml up -d
   ```

4. Inicia cada aplicación en su propia terminal, desde la raíz:

   ```powershell
   npm run dev:api
   npm run dev:web
   ```

La portada web está en http://localhost:3000. El API y OpenAPI están en http://localhost:8000 y http://localhost:8000/docs; la comprobación de proceso está en http://localhost:8000/health.

Para migraciones, desde `apps/api` con el entorno virtual activo:

```powershell
alembic upgrade head
alembic revision --autogenerate -m "descripcion"
```

Todavía no hay revisiones ni tablas de negocio. La migración inicial se generará cuando se defina el primer modelo.

## Validaciones

```powershell
npm run build:web
npm run lint:web
npm run lint:ui
npm run typecheck:web
npm run typecheck:ui
npm run lint:api
python -m pytest apps/api
```

Consulta [docs/10-development-guidelines.md](docs/10-development-guidelines.md) para decisiones y comandos adicionales.
