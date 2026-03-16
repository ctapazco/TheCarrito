import datetime
import time
from dataclasses import asdict, dataclass
from typing import Any, Dict, List

import pandas as pd
import requests
from bs4 import BeautifulSoup

from db import upsert_productos

BASE_URL = "https://www.mercadona.es"


@dataclass
class ProductoMercadona:
    nombre: str
    precio: float
    categoria: str
    marca: str
    url: str
    imagen: str
    fecha_actualizacion: datetime.datetime = datetime.datetime.utcnow()


def limpiar_producto(raw: Dict[str, Any]) -> ProductoMercadona:
    """Normaliza datos crudos del scraper."""
    nombre = str(raw.get("nombre", "")).strip()
    marca = str(raw.get("marca", "")).strip()
    categoria = str(raw.get("categoria", "")).strip() or "Sin categoría"
    url = str(raw.get("url", "")).strip()
    imagen = str(raw.get("imagen", "")).strip()

    precio = raw.get("precio")
    try:
        precio = float(precio)
    except Exception:
        precio = 0.0

    return ProductoMercadona(
        nombre=nombre,
        precio=precio,
        categoria=categoria,
        marca=marca,
        url=url,
        imagen=imagen,
    )


def scrapear_categoria(url_path: str) -> List[ProductoMercadona]:
    """Ejemplo de scraping de una categoría. Mercadona cambia su estructura frecuentemente."""
    url = f"{BASE_URL}{url_path}"
    response = requests.get(url, timeout=10)
    response.raise_for_status()

    soup = BeautifulSoup(response.text, "html.parser")

    # Esta selección es un ejemplo; adapta según la estructura real.
    items = soup.select(".product-card")
    productos = []

    for item in items:
        nombre = item.select_one(".product-card__title")
        precio = item.select_one(".product-card__price")
        marca = item.select_one(".product-card__brand")
        link = item.select_one("a")
        imagen = item.select_one("img")

        raw = {
            "nombre": nombre.get_text(strip=True) if nombre else "",
            "precio": precio.get_text(strip=True).replace("€", "").replace(",", ".") if precio else "0",
            "marca": marca.get_text(strip=True) if marca else "",
            "url": f"{BASE_URL}{link.get('href')}" if link and link.get("href") else "",
            "imagen": imagen.get("src") if imagen else "",
            "categoria": url_path,
        }

        producto = limpiar_producto(raw)
        productos.append(producto)

    return productos


def normalizar_con_pandas(productos: List[ProductoMercadona]) -> List[Dict[str, Any]]:
    """Aplica limpieza adicional con pandas para detectar duplicados y valores extremos."""
    df = pd.DataFrame([asdict(p) for p in productos])

    df = df.drop_duplicates(subset=["url"])
    df = df[df["precio"] >= 0]

    df["nombre"] = df["nombre"].str.normalize("NFKD").str.strip()

    return df.to_dict(orient="records")


def main():
    # Ejemplo: lista de rutas de categorías que queremos scrape.
    categorias = [
        "/supermercado/comprar/frutas-y-verduras",
        "/supermercado/comprar/carne-y-pollo",
        "/supermercado/comprar/pescados-y-mariscos",
    ]

    todos: List[ProductoMercadona] = []

    for ruta in categorias:
        try:
            print(f"Scrapeando {ruta}...")
            productos = scrapear_categoria(ruta)
            todos.extend(productos)
            time.sleep(1)
        except Exception as e:
            print(f"Error al scrapear {ruta}: {e}")

    cleaned = normalizar_con_pandas(todos)
    upsert_productos(cleaned)
    print(f"Guardado {len(cleaned)} productos (posible duplicado eliminado)." )


if __name__ == "__main__":
    main()
