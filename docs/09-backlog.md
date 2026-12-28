# Backlog inicial

## Infraestructura base

- [x] Monorepo con workspaces web y paquetes compartidos.
- [x] App Router con portada inicial y espacios de rutas por área.
- [x] Base FastAPI, CORS, errores centrales y health endpoint.
- [x] DeclarativeBase, engine, sesiones y entorno Alembic.
- [x] Ejemplo de PostgreSQL local y variables de entorno.
- [x] Documentación de arquitectura y aislamiento.

## Próximas decisiones y módulos

1. Definir modelo de tenant, estado, dominio y proceso de alta.
2. Definir identidad, autenticación, recuperación, sesiones y roles.
3. Diseñar la primera migración con tenant y usuario/miembro según decisión de identidad.
4. Establecer política de autorización y pruebas de aislamiento cruzado.
5. Implementar configuración del propietario de tienda y marca.
6. Diseñar catálogo, variantes, medios e inventario.
7. Definir pedidos y ciclo comercial antes de integrar pagos.
8. Elegir almacenamiento de medios, email, DNS y hosting según requisitos operativos.
