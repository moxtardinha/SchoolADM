import type { Request, Response } from "express";
import type { Frequencia, CriarFrequencia } from "../types/FrequenciaType.js";
import { CriarFrequenciaService, VerTodasFrequencias, VerFrequenciaPeloID, VerFrequenciasPeloAluno, AtualizarFrequencia, DeletarFrequencia } from "../services/FrequenciaService.js";

export async function CriarFrequenciaController(req: Request, res: Response) {
    try {
        const frequencia: CriarFrequencia = {
            ...req.body,
            dataAula: new Date(req.body.dataAula)
        }
        const novaFrequencia = await CriarFrequenciaService(frequencia, req.usuario!)
        return res.status(201).json(novaFrequencia)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarFrequencias(req: Request, res: Response) {
    try {
        const lista = await VerTodasFrequencias()
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarFrequenciaPeloID(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id)
        const frequencia = await VerFrequenciaPeloID(id)
        return res.status(200).json(frequencia)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarFrequenciasPeloAluno(req: Request, res: Response) {
    try {
        const alunoId: number = Number(req.params.alunoId)
        const lista = await VerFrequenciasPeloAluno(alunoId)
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function AtualizarFrequenciaController(req: Request, res: Response) {
    try {
        const frequencia: Frequencia = {
            ...req.body,
            id: Number(req.params.id)
        }
        const resultado = await AtualizarFrequencia(frequencia, req.usuario!)
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function DeletarFrequenciaController(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id)
        const resultado = await DeletarFrequencia(id)
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}