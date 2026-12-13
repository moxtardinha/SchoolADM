import type { NextFunction, Request, Response } from "express";
import { verificarToken, type Cargo } from "../utils/jwt.js";
import {
  DiretorEstaAtivoRepository,
  ProfessorEstaAtivoRepository,
} from "../repositories/AuthRepository.js";

declare global {
  namespace Express {
    interface Request {
      usuario?: { id: number; cargo: Cargo };
    }
  }
}

export async function autenticar(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.auth_token;
  if (typeof token !== "string" || !token) {
    return res.status(401).json({ message: "Não autenticado" });
  }
  let usuario: { id: number; cargo: Cargo };
  try {
    usuario = await verificarToken(token);
  } catch {
    return res.status(401).json({ message: "Não autenticado" });
  }
  try {
    const ativo =
      usuario.cargo === "diretor"
        ? await DiretorEstaAtivoRepository(usuario.id)
        : await ProfessorEstaAtivoRepository(usuario.id);
    if (!ativo) {
      return res.status(401).json({ message: "Não autenticado" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Erro Interno no Servidor" });
  }
  req.usuario = usuario;
  next();
}

export function somenteDiretor(req: Request, res: Response, next: NextFunction) {
  if (req.usuario?.cargo !== "diretor") {
    return res.status(403).json({ message: "Acesso negado" });
  }
  next();
}