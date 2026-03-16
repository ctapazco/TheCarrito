import express, { Application, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import productosRouter from "./routes/productos.js";
import carritosRouter from "./routes/carritos.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ status: "ok", message: "API de lista de compras" });
});

app.use("/productos", productosRouter);
app.use("/carritos", carritosRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
