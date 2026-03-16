import { query, getClient } from "../db/index.js";
import { Carrito, CarritoProducto } from "../models/carrito.js";

export type CarritoConProductos = {
  carrito: Carrito;
  productos: Array<{
    producto_id: number;
    nombre: string;
    precio: number;
    cantidad: number;
    subtotal: number;
  }>;
  total: number;
};

export async function obtenerCarritoConProductos(usuarioId: number): Promise<CarritoConProductos> {
  const carritoResult = await query<Carrito>(
    `SELECT * FROM carritos WHERE usuario_id = $1 ORDER BY fecha DESC LIMIT 1`,
    [usuarioId]
  );

  const carrito = carritoResult.rows[0];
  if (!carrito) {
    throw { status: 404, message: "Carrito no encontrado" };
  }

  const productsResult = await query(
    `SELECT p.id AS producto_id, p.nombre, p.precio, cp.cantidad,
            (p.precio * cp.cantidad) AS subtotal
     FROM carrito_productos cp
     JOIN productos p ON p.id = cp.producto_id
     WHERE cp.carrito_id = $1`,
    [carrito.id]
  );

  const productos = productsResult.rows;
  const total = productos.reduce((acc, item) => acc + Number(item.subtotal), 0);

  return { carrito, productos, total };
}

export async function crearCarrito(data: Partial<Carrito>): Promise<Carrito> {
  const { usuario_id, estado = "pendiente" } = data;

  const result = await query<Carrito>(
    `INSERT INTO carritos (usuario_id, fecha, total, estado)
     VALUES ($1, NOW(), 0, $2)
     RETURNING *`,
    [usuario_id, estado]
  );

  return result.rows[0];
}

export async function agregarProducto(
  carritoId: number,
  productoId: number,
  cantidad: number
): Promise<CarritoConProductos> {
  const client = await getClient();
  try {
    await client.query("BEGIN");

    const existing = await client.query<CarritoProducto>(
      `SELECT * FROM carrito_productos WHERE carrito_id = $1 AND producto_id = $2`,
      [carritoId, productoId]
    );

    if (existing.rowCount) {
      await client.query(
        `UPDATE carrito_productos
         SET cantidad = cantidad + $1
         WHERE carrito_id = $2 AND producto_id = $3`,
        [cantidad, carritoId, productoId]
      );
    } else {
      await client.query(
        `INSERT INTO carrito_productos (carrito_id, producto_id, cantidad)
         VALUES ($1, $2, $3)`,
        [carritoId, productoId, cantidad]
      );
    }

    await client.query(
      `UPDATE carritos
       SET total = (
         SELECT COALESCE(SUM(p.precio * cp.cantidad), 0)
         FROM carrito_productos cp
         JOIN productos p ON p.id = cp.producto_id
         WHERE cp.carrito_id = $1
       )
       WHERE id = $1`,
      [carritoId]
    );

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }

  return obtenerCarritoConProductos(carritoId);
}

export async function eliminarProducto(carritoId: number, productoId: number): Promise<void> {
  await query(
    `DELETE FROM carrito_productos WHERE carrito_id = $1 AND producto_id = $2`,
    [carritoId, productoId]
  );

  await query(
    `UPDATE carritos
     SET total = (
       SELECT COALESCE(SUM(p.precio * cp.cantidad), 0)
       FROM carrito_productos cp
       JOIN productos p ON p.id = cp.producto_id
       WHERE cp.carrito_id = $1
     )
     WHERE id = $1`,
    [carritoId]
  );
}
