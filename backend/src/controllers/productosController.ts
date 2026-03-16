import { Request, Response, NextFunction } from "express";
import * as productoService from "../services/productoService.js";

export async function obtenerProductos(req: Request, res: Response, next: NextFunction) {
  try {
    const productos = await productoService.listarProductos();
    res.json(productos);
  } catch (error) {
    next(error);
  }
}

export async function crearProducto(req: Request, res: Response, next: NextFunction) {
  try {
    const producto = await productoService.crearProducto(req.body);
    res.status(201).json(producto);
  } catch (error) {
    next(error);
  }
}

export async function actualizarProducto(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const producto = await productoService.actualizarProducto(Number(id), req.body);
    res.json(producto);
  } catch (error) {
    next(error);
  }
}

export async function eliminarProducto(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await productoService.eliminarProducto(Number(id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
