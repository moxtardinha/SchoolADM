import type { Request, Response } from "express";
import type { Ocorrencia, CriarOcorrencia } from "../types/OcorrenciaType.js";
import { CriarOcorrenciaService, VerTodasOcorrencias, VerOcorrenciaPeloID, VerOcorrenciasPeloAluno, AtualizarOcorrencia, DeletarOcorrencia } from "../services/OcorrenciaService.js";

export async function CriarOcorrenciaController(req: Request, res: Response) {
    try {
        const ocorrencia: CriarOcorrencia = {
            ...req.body,
            professorId: req.usuario!.id
        }
        const novaOcorrencia = await CriarOcorrenciaService(ocorrencia)
        return res.status(201).json(novaOcorrencia)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarOcorrencias(req: Request, res: Response) {
    try {
        const lista = await VerTodasOcorrencias()
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarOcorrenciaPeloID(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id)
        const ocorrencia = await VerOcorrenciaPeloID(id)
        return res.status(200).json(ocorrencia)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function ListarOcorrenciasPeloAluno(req: Request, res: Response) {
    try {
        const alunoId: number = Number(req.params.alunoId)
        const lista = await VerOcorrenciasPeloAluno(alunoId)
        return res.status(200).json(lista)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function AtualizarOcorrenciaController(req: Request, res: Response) {
    try {
        const ocorrencia: Ocorrencia = {
            ...req.body,
            id: Number(req.params.id)
        }
        const resultado = await AtualizarOcorrencia(ocorrencia)
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}

export async function DeletarOcorrenciaController(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id)
        const resultado = await DeletarOcorrencia(id)
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}