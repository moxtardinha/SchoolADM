import type { Request, Response } from "express";
import type { Aluno, CriarAluno } from "../types/AlunoType.js";
import { CriarAlunoService, VerAlunoPeloID, VerTodosAlunos, AtualizarAluno, AtribuirTurma, DeletarAluno } from "../services/AlunosService.js";

export async function CriarAluno(req: Request, res: Response) {
    try {
        const aluno: CriarAluno = {
            ...req.body,
            dataNascimento: new Date(req.body.dataNascimento)
        }
        const novoAluno = await CriarAlunoService(aluno)
        if ("httpStatus" in novoAluno) {
            return res.status(novoAluno.httpStatus).json({ message: novoAluno.message })
        }
        return res.status(201).json(novoAluno);
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarAlunos(req: Request, res: Response) {
    try {
        const lista = await VerTodosAlunos()
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarAlunoPeloID(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id)
        const aluno = await VerAlunoPeloID(id);
        if ("httpStatus" in aluno) {
            return res.status(aluno.httpStatus).json({ message: aluno.message })
        }
        return res.status(200).json(aluno)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function AtualizarAlunoController(req: Request, res: Response) {
    try {
        const aluno: Aluno = {
            ...req.body,
            id: Number(req.params.id),
            dataNascimento: new Date(req.body.dataNascimento)
        }
        const resultado = await AtualizarAluno(aluno);
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}
export async function DeletarAlunoController(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id)
        const resultado = await DeletarAluno(id)
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function AtribuirTurmaController(req: Request, res: Response) {
    try {
        const id: number = Number(req.query.id)
        const idTurma: number = Number(req.query.idTurma)
        const resultado = await AtribuirTurma(id, idTurma)
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}