import { Container, CssBaseline, Typography } from "@mui/material";
import ListaProductos from "./components/ListaProductos";

export default function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Lista de la compra (Mercadona)
        </Typography>
        <ListaProductos />
      </Container>
    </>
  );
}
