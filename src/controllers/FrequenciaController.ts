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
        if ("httpStatus" in novaFrequencia) {
            return res.status(novaFrequencia.httpStatus).json({ message: novaFrequencia.message })
        }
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
        if ("httpStatus" in frequencia) {
            return res.status(frequencia.httpStatus).json({ message: frequencia.message })
        }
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
        if ("httpStatus" in lista) {
            return res.status(lista.httpStatus).json({ message: lista.message })
        }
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
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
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
        if ("httpStatus" in resultado) {
            return res.status(resultado.httpStatus).json({ message: resultado.message })
        }
        return res.status(200).json(resultado)
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"})
    }
}