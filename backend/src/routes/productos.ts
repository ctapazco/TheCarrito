import { Router } from "express";
import {
  crearProducto,
  eliminarProducto,
  obtenerProductos,
  actualizarProducto,
} from "../controllers/productosController.js";

const router = Router();

router.get("/", obtenerProductos);
router.post("/", crearProducto);
router.put("/:id", actualizarProducto);
router.delete("/:id", eliminarProducto);

export default router;
