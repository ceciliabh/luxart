# Visión del producto

## Objetivo

Fashion SaaS permitirá que negocios independientes creen tiendas online con identidad visual, dominio, catálogo, clientes, pedidos, inventario y reglas comerciales propias.

La plataforma tendrá un panel central de superadministración y un espacio de administración independiente por tienda. El escaparate público de cada negocio usará la marca y el dominio que este configure.

## Alcance de esta base

Este repositorio solo prepara la infraestructura técnica: monorepo, aplicación Next.js, aplicación FastAPI, conexión de base de datos, migraciones vacías, configuración local y decisiones de arquitectura.

No incluye todavía cuentas, autenticación, tiendas configurables, catálogo, checkout, pagos, suscripciones ni paneles comerciales.

## Principios

- Aislamiento lógico de datos por tenant en una base PostgreSQL compartida.
- Separación de responsabilidades entre frontend y API.
- Monolito modular para reducir operación mientras el producto está iniciando.
- Configuración explícita por entorno y secretos fuera del control de versiones.
- Interfaces pequeñas que permitan sumar módulos sin anticipar funcionalidades.
