# 🛒 TheCarrito - Compra inteligente, precios reales

**Ahorra dinero en tu lista de compra comparando precios en tiempo real**

TheCarrito es tu asistente personal para comprar más barato en los supermercados españoles. Crea listas de compra personalizadas, descubre ofertas, compara precios entre tiendas y accede a tus productos favoritos en un solo lugar.

## ✨ Características principales

- **Precios en tiempo real** — Actualizaciones automáticas de ofertas en supermercados
- **Listas de compra personalizadas** — Crea, guarda y gestiona tus listas fácilmente
- **Comparativa de precios** — Encuentra dónde comprar más barato
- **Productos favoritos** — Guarda tus artículos más frecuentes
- **Perfil de usuario** — Personaliza tu experiencia de compra
- **Descubrimiento de ofertas** — Recibe notificaciones de precios bajos

## 🚀 Cómo empezar

### Requisitos previos
- PostgreSQL instalado
- Node.js v16+
- Python 3.8+

### Instalación rápida

```bash
# 1. Clonar el repositorio
git clone https://github.com/ctapazco/TheCarrito.git
cd TheCarrito

# 2. Instalar dependencias
npm install --prefix backend
npm install --prefix frontend
pip install -r scraper/requirements.txt

# 3. Configurar base de datos
# Crea la base de datos PostgreSQL y copia el schema
psql -U usuario -d thecarrito < backend/db/schema.sql

# 4. Configurar variables de entorno
# Crea archivos .env en backend/ y frontend/ con tus credenciales

# 5. Lanzar la aplicación
npm run dev --prefix backend &
npm run dev --prefix frontend
```

Accede a la app en `http://localhost:5173`

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite, CSS moderno
- **Backend**: Node.js, Express, TypeScript, PostgreSQL
- **Datos**: Web scraping automático con Python

*Desarrollado con asistencia de IA (Claude) y agentes inteligentes para acelerar la innovación.*

## 📝 Licencia

MIT

## 💬 Contacto

¿Preguntas o sugerencias? Abre un issue en este repositorio.
