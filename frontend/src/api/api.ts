import axios from "axios";
import { Producto } from "../types/producto";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function fetchProductos(): Promise<Producto[]> {
  const response = await api.get<Producto[]>("/productos");
  return response.data;
}

export async function crearProducto(producto: Partial<Producto>): Promise<Producto> {
  const response = await api.post<Producto>("/productos", producto);
  return response.data;
}

export async function actualizarProducto(id: number, producto: Partial<Producto>): Promise<Producto> {
  const response = await api.put<Producto>(`/productos/${id}`, producto);
  return response.data;
}

export async function eliminarProducto(id: number): Promise<void> {
  await api.delete(`/productos/${id}`);
}
