import type { Request, Response } from "express";
import type { ProfessorTurma } from "../types/ProfessorTurmaType.js";
import { VincularProfessorTurmaService, VerTodosProfessoresTurmas, VerProfessoresPelaTurma, VerTurmasPeloProfessor, DesvincularProfessorTurma } from "../services/ProfessorTurmaService.js";

export async function VincularProfessorTurmaController(req: Request, res: Response) {
    try {
        const vinculo: ProfessorTurma = req.body
        const novoVinculo = await VincularProfessorTurmaService(vinculo)
        if ("httpStatus" in novoVinculo) {
            return res.status(novoVinculo.httpStatus).json({ message: novoVinculo.message })
        }
        return res.status(201).json(novoVinculo)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarProfessoresTurmas(req: Request, res: Response) {
    try {
        const lista = await VerTodosProfessoresTurmas()
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarProfessoresPelaTurma(req: Request, res: Response) {
    try {
        const turmaId: number = Number(req.params.turmaId)
        const lista = await VerProfessoresPelaTurma(turmaId)
        if ("httpStatus" in lista) {
            return res.status(lista.httpStatus).json({ message: lista.message })
        }
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarTurmasPeloProfessor(req: Request, res: Response) {
    try {
        const professorId: number = Number(req.params.professorId)
        const lista = await VerTurmasPeloProfessor(professorId)
        if ("httpStatus" in lista) {
            return res.status(lista.httpStatus).json({ message: lista.message })
        }
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function DesvincularProfessorTurmaController(req: Request, res: Response) {
    try {
        const vinculo: ProfessorTurma = {
            professorId: Number(req.params.professorId),
            turmaId: Number(req.params.turmaId)
        }
        const resultado = await DesvincularProfessorTurma(vinculo)
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}