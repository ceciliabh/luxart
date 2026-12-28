# Seguridad

## Estado actual

La autenticación, autorización, gestión de sesiones, límites de tasa, verificación de dominios y pagos no están implementados. Los secretos en `.env.example` son marcadores locales y no son credenciales de producción.

## Reglas

- Mantener `.env` y `.env.local` fuera de Git; usar un gestor de secretos en despliegue.
- Reemplazar `SECRET_KEY` y `JWT_SECRET_KEY` antes de habilitar cualquier mecanismo que dependa de ellas.
- Limitar CORS a orígenes conocidos. `CORS_ORIGINS` acepta lista separada por comas.
- Usar TLS para tráfico público y conexiones PostgreSQL en producción.
- No registrar contraseñas, tokens, datos de pago ni contenido sensible de solicitudes.
- Validar permisos y tenant en servidor para cada operación.
- Devolver errores internos sin stack trace al cliente y conservar detalles en logs controlados.
- Aplicar migraciones revisadas durante despliegues; limitar privilegios de la cuenta de runtime.

Las claves están preparadas para configuración futura, pero actualmente no se usan para autenticar solicitudes.
