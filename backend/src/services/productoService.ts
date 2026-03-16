import { query } from "../db/index.js";
import { Producto } from "../models/producto.js";

export async function listarProductos(): Promise<Producto[]> {
  const result = await query<Producto>(
    `SELECT id, nombre, precio, categoria, marca, url, imagen, fecha_actualizacion
     FROM productos
     ORDER BY nombre`
  );
  return result.rows;
}

export async function crearProducto(data: Partial<Producto>): Promise<Producto> {
  const { nombre, precio, categoria, marca, url, imagen } = data;
  const result = await query<Producto>(
    `INSERT INTO productos (nombre, precio, categoria, marca, url, imagen, fecha_actualizacion)
     VALUES ($1, $2, $3, $4, $5, $6, NOW())
     RETURNING *`,
    [nombre, precio, categoria, marca, url, imagen]
  );

  return result.rows[0];
}

export async function actualizarProducto(id: number, data: Partial<Producto>): Promise<Producto> {
  const existing = await query<Producto>("SELECT * FROM productos WHERE id = $1", [id]);
  if (!existing.rowCount) {
    throw { status: 404, message: "Producto no encontrado" };
  }

  const producto = existing.rows[0];
  const updated = {
    ...producto,
    ...data,
  };

  const result = await query<Producto>(
    `UPDATE productos
     SET nombre = $1, precio = $2, categoria = $3, marca = $4, url = $5, imagen = $6, fecha_actualizacion = NOW()
     WHERE id = $7
     RETURNING *`,
    [
      updated.nombre,
      updated.precio,
      updated.categoria,
      updated.marca,
      updated.url,
      updated.imagen,
      id,
    ]
  );

  return result.rows[0];
}

export async function eliminarProducto(id: number): Promise<void> {
  await query("DELETE FROM productos WHERE id = $1", [id]);
}
