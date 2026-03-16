import os
import psycopg2
from psycopg2.extras import execute_values
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL no está configurado en el entorno")


def get_conn():
    return psycopg2.connect(DATABASE_URL)


def upsert_productos(productos):
    """Inserta o actualiza la tabla de productos con la lista de dicts devueltos por el scraper."""
    if not productos:
        return

    cols = ["nombre", "precio", "categoria", "marca", "url", "imagen", "fecha_actualizacion"]

    with get_conn() as conn:
        with conn.cursor() as cur:
            values = [
                (
                    p.get("nombre"),
                    p.get("precio"),
                    p.get("categoria"),
                    p.get("marca"),
                    p.get("url"),
                    p.get("imagen"),
                    p.get("fecha_actualizacion"),
                )
                for p in productos
            ]

            execute_values(
                cur,
                f"INSERT INTO productos ({', '.join(cols)}) VALUES %s \
                 ON CONFLICT (url) DO UPDATE SET
                   nombre = EXCLUDED.nombre,
                   precio = EXCLUDED.precio,
                   categoria = EXCLUDED.categoria,
                   marca = EXCLUDED.marca,
                   imagen = EXCLUDED.imagen,
                   fecha_actualizacion = EXCLUDED.fecha_actualizacion",
                values,
            )
        conn.commit()
