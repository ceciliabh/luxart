# Requisitos funcionales

Estos requisitos describen el producto futuro. No están implementados en la base actual.

## Roles previstos

- **Superadministrador:** administra la plataforma y la operación global.
- **Propietario de tienda:** configura su negocio, marca, dominio, catálogo, inventario y pedidos.
- **Cliente final:** navega una tienda, gestiona su compra y consulta sus pedidos.

## Capacidades previstas

1. Alta y configuración de una tienda y su identidad visual.
2. Asignación y validación de dominio propio.
3. Administración de productos, variantes, imágenes, precios y disponibilidad.
4. Control de existencias y registro de movimientos de inventario.
5. Gestión de clientes y pedidos dentro de una tienda.
6. Configuración comercial por tienda, incluyendo moneda, impuestos y políticas.
7. Administración global de tiendas y estado de plataforma.
8. Consulta del escaparate por el dominio de la tienda.

## Criterios de producto que deben definirse antes de cada módulo

- Flujos y permisos por rol.
- Reglas de unicidad y alcance por tenant.
- Estados y transiciones válidas.
- Retención, privacidad y exportación de datos.
- Integraciones externas requeridas y sus límites operativos.

No se presupone proveedor de pagos, autenticación, email, almacenamiento de medios ni DNS.
