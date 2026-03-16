import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { fetchProductos, crearProducto, eliminarProducto } from "../api/api";
import { Producto } from "../types/producto";
import ProductoRow from "./ProductoRow";

const DEFAULT_PRODUCTO: Partial<Producto> = {
  nombre: "",
  precio: 0,
  categoria: "",
  marca: "",
  url: "",
  imagen: "",
};

export default function ListaProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [comprados, setComprados] = useState<Set<number>>(new Set());

  useEffect(() => {
    setLoading(true);
    fetchProductos()
      .then((data) => {
        setProductos(data);
      })
      .catch((err) => {
        console.error(err);
        setError("No se pudo cargar los productos. Intenta de nuevo más tarde.");
      })
      .finally(() => setLoading(false));
  }, []);

  const total = useMemo(
    () => productos.reduce((sum, p) => sum + p.precio, 0),
    [productos]
  );

  const handleToggleComprado = (id: number) => {
    setComprados((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleCrearProducto = async () => {
    const payload = { ...DEFAULT_PRODUCTO, nombre: "Nuevo producto" };
    try {
      const created = await crearProducto(payload);
      setProductos((prev) => [...prev, created]);
    } catch (err) {
      console.error(err);
      setError("No se pudo crear el producto.");
    }
  };

  const handleEliminar = async (id: number) => {
    try {
      await eliminarProducto(id);
      setProductos((prev) => prev.filter((p) => p.id !== id));
      setComprados((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } catch (err) {
      console.error(err);
      setError("No se pudo eliminar el producto.");
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={6}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box mt={4}>
        <Typography color="error" variant="body1">
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">Productos</Typography>
        <Button variant="contained" onClick={handleCrearProducto}>
          Agregar producto
        </Button>
      </Box>
      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>Marca</TableCell>
              <TableCell>Categoría</TableCell>
              <TableCell>Precio</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {productos.map((producto) => (
              <ProductoRow
                key={producto.id}
                producto={producto}
                comprado={comprados.has(producto.id)}
                onToggleComprado={handleToggleComprado}
                onEditar={() => {
                  // TODO: abrir modal para editar
                }}
                onEliminar={handleEliminar}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={3} display="flex" justifyContent="space-between">
        <Typography variant="subtitle1">Total aproximado:</Typography>
        <Typography variant="subtitle1" fontWeight={700}>
          {total.toFixed(2)} €
        </Typography>
      </Box>
    </Box>
  );
}
