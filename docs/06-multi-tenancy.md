# Aislamiento multi-tenant

## Modelo

La plataforma compartirá una base PostgreSQL. Las futuras tablas de tiendas contendrán un `tenant_id` que identifica el alcance de cada negocio. La base de infraestructura no crea todavía entidades de tenant ni aplica filtros automáticos.

## Reglas obligatorias para futuras funcionalidades

1. Resolver el tenant en el servidor desde un dominio verificado o una membresía autenticada. No confiar en un `tenant_id` enviado por el navegador como autoridad.
2. Crear un contexto de tenant explícito al entrar a una operación protegida.
3. Incluir el tenant en cada lectura, actualización y eliminación de entidades de tienda.
4. En escrituras, fijar el `tenant_id` del contexto del servidor y comprobar que todas las relaciones pertenecen a ese tenant.
5. Incluir `tenant_id` en restricciones únicas, claves foráneas compuestas e índices cuando la regla sea tenant-local.
6. Probar acceso cruzado entre tenants en cada módulo que maneje datos de tienda.
7. Mantener las operaciones globales de superadministración separadas y con autorización explícita.

## Resolución de dominio

Un dominio personalizado debe validarse y mapearse a una tienda activa. La resolución debe normalizar hostname, validar estado y evitar aceptar una tienda elegida solo por un parámetro de URL. Los dominios y certificados se configurarán cuando se elija la estrategia de hosting.

## Defensa adicional

El filtro SQL de aplicación es obligatorio. PostgreSQL Row Level Security puede evaluarse como segunda capa tras definir el ciclo de transacción y contexto; esta base no lo habilita ni lo presupone.
