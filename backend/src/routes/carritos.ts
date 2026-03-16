import { Router } from "express";
import {
  obtenerCarrito,
  crearCarrito,
  agregarProductoAlCarrito,
  eliminarProductoDelCarrito,
} from "../controllers/carritosController.js";

const router = Router();

// Obtener carrito de un usuario y total
router.get("/:usuarioId", obtenerCarrito);
router.post("/", crearCarrito);
router.post("/:carritoId/productos", agregarProductoAlCarrito);
router.delete("/:carritoId/productos/:productoId", eliminarProductoDelCarrito);

export default router;
