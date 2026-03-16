export type CarritoEstado = "pendiente" | "comprado" | "cancelado";

export interface Carrito {
  id: number;
  usuario_id: number;
  fecha: Date;
  total: number;
  estado: CarritoEstado;
}

export interface CarritoProducto {
  carrito_id: number;
  producto_id: number;
  cantidad: number;
}
