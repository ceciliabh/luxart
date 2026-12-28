# Guías de desarrollo

## Estructura y responsabilidad

- Mantener UI y navegación en `apps/web`, reglas y persistencia en `apps/api`.
- Crear módulos de API por capacidad con router, esquemas y servicios cuando el caso lo requiera.
- Añadir tipos y utilidades compartidos solo cuando al menos dos consumidores los necesiten.
- No importar modelos de negocio entre módulos como atajo; definir contratos y dependencias claras.
- No crear tablas, usuarios de prueba ni datos simulados como si fueran datos reales.

## Comandos

Desde la raíz:

```powershell
npm install
npm run dev:web
npm run build:web
npm run lint:web
npm run lint:ui
npm run typecheck:web
npm run typecheck:ui
npm run dev:api
npm run lint:api
python -m pytest apps/api
```

Para Python, crear y activar un entorno virtual dentro de `apps/api`, luego ejecutar `python -m pip install -e ".[dev]"`. Para PostgreSQL local opcional, usar `docker compose -f infrastructure/compose.yaml up -d`.

Desde `apps/api` con el entorno activo:

```powershell
alembic upgrade head
alembic revision --autogenerate -m "descripcion"
```

No se incluye una suite de pruebas comercial en este arranque. Al añadir cada módulo, agregar pruebas de unidad y API, con casos de acceso entre tenants.
