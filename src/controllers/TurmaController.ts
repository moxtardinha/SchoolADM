import type { Request, Response } from "express";
import type { Turma, CriarTurma } from "../types/TurmaType.js";
import { CriarTurmaService, VerTodasTurmas, VerTurmaPeloID, AtualizarTurma, DeletarTurma } from "../services/TurmaService.js";

export async function CriarTurmaController(req: Request, res: Response) {
    try {
        const turma: CriarTurma = req.body
        const novaTurma = await CriarTurmaService(turma)
        return res.status(201).json(novaTurma)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarTurmas(req: Request, res: Response) {
    try {
        const lista = await VerTodasTurmas()
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarTurmaPeloID(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id)
        const turma = await VerTurmaPeloID(id)
        return res.status(200).json(turma)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function AtualizarTurmaController(req: Request, res: Response) {
    try {
        const turma: Turma = {
            ...req.body,
            id: Number(req.params.id)
        }
        const resultado = await AtualizarTurma(turma)
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function DeletarTurmaController(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id)
        const resultado = await DeletarTurma(id)
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}