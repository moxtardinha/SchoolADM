import type { Request, Response } from "express";
import type { Professor, CriarProfessor } from "../types/ProfessorType.js";
import { CriarProfessorService, VerTodosProfessores, VerProfessorPeloID, AtualizarProfessor, MudarSenhaProfessor, DeletarProfessor } from "../services/ProfessorService.js";

export async function CriarProfessorController(req: Request, res: Response) {
    try {
        const professor: CriarProfessor = req.body;
        const novoProfessor = await CriarProfessorService(professor);
        if ("httpStatus" in novoProfessor) {
            return res.status(novoProfessor.httpStatus).json({ message: novoProfessor.message });
        }
        return res.status(201).json(novoProfessor);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function ListarProfessores(req: Request, res: Response) {
    try {
        const lista = await VerTodosProfessores();
        return res.status(200).json(lista);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function ListarProfessorPeloID(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id);
        const professor = await VerProfessorPeloID(id);
        if ("httpStatus" in professor) {
            return res.status(professor.httpStatus).json({ message: professor.message });
        }
        return res.status(200).json(professor);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function AtualizarProfessorController(req: Request, res: Response) {
    try {
        const professor: Professor = {
            ...req.body,
            id: Number(req.params.id)
        }
        const resultado = await AtualizarProfessor(professor);
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message });
        }
        return res.status(200).json(resultado);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function MudarSenhaProfessorController(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id);
        const senha: string = req.body.senha;
        const resultado = await MudarSenhaProfessor(id, senha);
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message });
        }
        return res.status(200).json(resultado);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function DeletarProfessorController(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id);
        const resultado = await DeletarProfessor(id);
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message });
        }
        return res.status(200).json(resultado);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}