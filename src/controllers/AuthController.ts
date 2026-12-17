import type { Request, Response } from "express";
import {
  AtivarDiretorService,
  InativarDiretorService,
  AtivarProfessorService,
  InativarProfessorService,
  ListarDiretoresPendentesService,
  ListarProfessoresPendentesService,
  LoginDiretorService,
  LoginProfessorService,
} from "../services/AuthService.js";

export async function LogarDiretorController(req: Request, res: Response) {
    try {
        const { cpf, senha } = req.body;
        const resultado = await LoginDiretorService(cpf, senha);
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message });
        }
        res.cookie("auth_token", resultado.jwttoken, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 2 * 60 * 60 * 1000
        });
        return res.status(200).json({ message: "Usuário válido e logado", usuario: resultado.usuario });
    }catch(error) {
        console.log(error);
        return res.status(401).json({ message: "CPF ou senha inválidos" });
    }
}

export async function LogarProfessorController(req: Request, res: Response) {
    try {
        const { cpf, senha } = req.body;
        const resultado = await LoginProfessorService(cpf, senha);
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message });
        }
        res.cookie("auth_token", resultado.jwttoken, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 2 * 60 * 60 * 1000
        });
        return res.status(200).json({ message: "Usuário válido e logado", usuario: resultado.usuario });
    }catch(error) {
        console.log(error);
        return res.status(401).json({ message: "CPF ou senha inválidos" });
    }
}

export async function DeslogarController(req: Request, res: Response) {
    res.clearCookie("auth_token", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
    })
    return res.status(200).json({ message: "Deslogado" });
}

export async function AtivarDiretorController(req: Request, res: Response) {
    try {
        const resultado = await AtivarDiretorService(req.body.cpf)
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Erro Interno no Servidor" })
    }
}

export async function AtivarProfessorController(req: Request, res: Response) {
    try {
        const resultado = await AtivarProfessorService(req.body.cpf)
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Erro Interno no Servidor" })
    }
}

export async function InativarDiretorController(req: Request, res: Response) {
    try {
        const resultado = await InativarDiretorService(req.body.cpf)
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Erro Interno no Servidor" })
    }
}

export async function InativarProfessorController(req: Request, res: Response) {
    try {
        const resultado = await InativarProfessorService(req.body.cpf)
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Erro Interno no Servidor" })
    }
}

export async function ListarDiretoresPendentesController(req: Request, res: Response) {
    try {
        const lista = await ListarDiretoresPendentesService()
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Erro Interno no Servidor" })
    }
}

export async function ListarProfessoresPendentesController(req: Request, res: Response) {
    try {
        const lista = await ListarProfessoresPendentesService()
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Erro Interno no Servidor" })
    }
}