import { Request, Response, NextFunction } from "express";
import * as carritoService from "../services/carritoService.js";

export async function obtenerCarrito(req: Request, res: Response, next: NextFunction) {
  try {
    const usuarioId = Number(req.params.usuarioId);
    const carrito = await carritoService.obtenerCarritoConProductos(usuarioId);
    res.json(carrito);
  } catch (error) {
    next(error);
  }
}

export async function crearCarrito(req: Request, res: Response, next: NextFunction) {
  try {
    const carrito = await carritoService.crearCarrito(req.body);
    res.status(201).json(carrito);
  } catch (error) {
    next(error);
  }
}

export async function agregarProductoAlCarrito(req: Request, res: Response, next: NextFunction) {
  try {
    const carritoId = Number(req.params.carritoId);
    const { productoId, cantidad = 1 } = req.body;
    const carrito = await carritoService.agregarProducto(carritoId, Number(productoId), Number(cantidad));
    res.json(carrito);
  } catch (error) {
    next(error);
  }
}

export async function eliminarProductoDelCarrito(req: Request, res: Response, next: NextFunction) {
  try {
    const carritoId = Number(req.params.carritoId);
    const productoId = Number(req.params.productoId);
    await carritoService.eliminarProducto(carritoId, productoId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
