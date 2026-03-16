# Supermercado Shopping List

Monorepo para una aplicación de lista de compras para supermercados en España.

## Estructura general

- `backend/`: API REST con Node.js, Express y TypeScript.
- `frontend/`: App web con React, TypeScript y Vite.
- `scraper/`: Scraper en Python para obtener precios de Mercadona y guardar en PostgreSQL.

## Cómo usar

1. Arrancar PostgreSQL y crear la base de datos.
2. Configurar variables de entorno (`.env`) en cada proyecto.
3. Ejecutar `npm install` en `backend/` y `frontend/`.
4. Ejecutar `pip install -r scraper/requirements.txt`.
