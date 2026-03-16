import { IconButton, TableCell, TableRow, TextField } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Producto } from "../types/producto";

interface Props {
  producto: Producto;
  onToggleComprado: (id: number) => void;
  onEditar: (producto: Producto) => void;
  onEliminar: (id: number) => void;
  comprado: boolean;
}

export default function ProductoRow({ producto, onToggleComprado, onEditar, onEliminar, comprado }: Props) {
  return (
    <TableRow hover>
      <TableCell>{producto.nombre}</TableCell>
      <TableCell>{producto.marca}</TableCell>
      <TableCell>{producto.categoria}</TableCell>
      <TableCell>{producto.precio.toFixed(2)} €</TableCell>
      <TableCell>
        <IconButton
          size="small"
          color={comprado ? "success" : "default"}
          onClick={() => onToggleComprado(producto.id)}
          aria-label="Marcar como comprado"
        >
          <CheckCircleIcon />
        </IconButton>
        <IconButton size="small" onClick={() => onEditar(producto)} aria-label="Editar">
          <EditIcon />
        </IconButton>
        <IconButton size="small" onClick={() => onEliminar(producto.id)} aria-label="Eliminar">
          <DeleteIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}
