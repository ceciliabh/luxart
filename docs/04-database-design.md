# Diseño de base de datos

## Decisión inicial

Se usará PostgreSQL compartido con aislamiento lógico por `tenant_id`. El repositorio solo contiene `DeclarativeBase`, convención de nombres, engine, factoría de sesiones y entorno Alembic. No hay tablas de negocio ni migraciones de entidades.

## Convenciones para modelos futuros

- Cada entidad perteneciente a una tienda tendrá un `tenant_id` obligatorio, índice y clave foránea a la tienda.
- Las consultas deberán incluir tenant de forma explícita.
- Las restricciones únicas de datos de tienda incluirán `tenant_id`, por ejemplo (`tenant_id`, `slug`).
- Las relaciones entre registros de negocio deben impedir enlaces entre tenants; considerar claves foráneas compuestas donde corresponda.
- Fechas se guardarán en UTC con zona horaria. Los importes y cantidades usarán tipos decimales adecuados, no punto flotante.
- Cambios de esquema se aplicarán con revisiones Alembic revisadas en control de versiones. No ejecutar `Base.metadata.create_all` en producción.

## Conexión

La URL usa el driver Psycopg 3: `postgresql+psycopg://...`. El engine tiene `pool_pre_ping=True`; `SessionLocal` desactiva autoflush y autocommit, y la dependencia `get_db` cierra cada sesión.

El servicio Docker Compose es opcional para desarrollo y usa credenciales locales de ejemplo. En despliegue, configurar URL, usuario, contraseña, red y TLS por el proveedor elegido.
