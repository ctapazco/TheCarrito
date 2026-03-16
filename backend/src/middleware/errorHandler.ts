import { NextFunction, Request, Response } from "express";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error(err);
  const status = (err as any)?.status || 500;
  const message = (err as any)?.message || "Error interno del servidor";

  res.status(status).json({ error: message });
}
