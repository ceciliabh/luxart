# Contratos API

## Convenciones

- FastAPI publica OpenAPI en `/openapi.json`, Swagger UI en `/docs` y ReDoc en `/redoc`.
- Los módulos viven en `apps/api/app/modules/<modulo>` y registran routers desde `app/main.py`.
- Las respuestas de error centralizadas usan `error.code`, `error.message` y, cuando aplica, `error.details`.
- La estrategia de versionado HTTP se decidirá antes de publicar endpoints comerciales; no se agregó un prefijo prematuro.

## Contrato implementado

### `GET /health`

Comprueba que el proceso de API responde. No comprueba PostgreSQL.

Respuesta `200`:

```json
{
  "status": "ok",
  "service": "fashion-saas-api"
}
```

Los contratos de tiendas, usuarios, productos, pedidos y autenticación se definirán con sus módulos y requisitos.
