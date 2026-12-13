import type { Request, Response } from "express";
import type { Diretor, CriarDiretor } from "../types/DiretorType.js";
import { CriarDiretorService, VerTodosDiretores, VerDiretorPeloID, AtualizarDiretor, MudarSenhaDiretorPeloID, DeletarDiretorService } from "../services/DiretorService.js";

export async function CriarDiretorController(req: Request, res: Response) {
    try {
        const diretor: CriarDiretor = req.body;
        const novoDiretor = await CriarDiretorService(diretor);
        return res.status(201).json(novoDiretor);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function ListarDiretores(req: Request, res: Response) {
    try {
        const lista = await VerTodosDiretores();
        return res.status(200).json(lista);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function ListarDiretorPeloID(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id);
        const diretor = await VerDiretorPeloID(id);
        return res.status(200).json(diretor);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function AtualizarDiretorController(req: Request, res: Response) {
    try {
        const diretor: Diretor = {
            ...req.body,
            id: Number(req.params.id)
        }
        const resultado = await AtualizarDiretor(diretor);
        return res.status(200).json(resultado);
    }catch(error) {
        console.log(error)
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function MudarSenhaDiretorController(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id);
        const senha: string = req.body.senha;
        const resultado = await MudarSenhaDiretorPeloID(id, senha);
        return res.status(200).json(resultado);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}

export async function DeletarDiretorController(req: Request, res: Response) {
    try {
        const id: number = Number(req.params.id);
        const resultado = await DeletarDiretorService(id);
        return res.status(200).json(resultado);
    }catch(error) {
        console.log(error);
        return res.status(500).json({ message: "Ocorreu um erro no servidor"});
    }
}