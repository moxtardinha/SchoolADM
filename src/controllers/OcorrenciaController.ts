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
        if ("httpStatus" in novaOcorrencia) {
            return res.status(novaOcorrencia.httpStatus).json({ message: novaOcorrencia.message })
        }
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
        if ("httpStatus" in ocorrencia) {
            return res.status(ocorrencia.httpStatus).json({ message: ocorrencia.message })
        }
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
        if ("httpStatus" in lista) {
            return res.status(lista.httpStatus).json({ message: lista.message })
        }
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
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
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
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}