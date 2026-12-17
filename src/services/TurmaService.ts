import type { Turma, CriarTurma } from "../types/TurmaType.js";
import {
  AtualizarTurmaPeloID,
  CriarTurmaRepositorie,
  DeletarTurmaPeloID,
  MostrarTurmas,
  MostrarTurmaPeloID,
} from "../repositories/TurmaRepository.js";

export async function CriarTurmaService(turma: CriarTurma) {
  if (typeof turma.nome !== "string" || typeof turma.ano !== "number") {
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (!turma.nome || !turma.ano) {
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (!Number.isInteger(turma.ano)) {
    return { message: "Ano em formato inválido", httpStatus: 400 };
  }
  if (turma.nome.length < 2 || turma.nome.length > 100) {
    return { message: "Tamanho dos dados Inválidos", httpStatus: 400 };
  }
  if (turma.ano < 2000 || turma.ano > new Date().getFullYear() + 1) {
    return { message: "Ano fora do intervalo permitido", httpStatus: 400 };
  }
  return await CriarTurmaRepositorie(turma);
}

export async function VerTodasTurmas() {
  return await MostrarTurmas();
}

export async function VerTurmaPeloID(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return { message: "Tipo do ID inválido!", httpStatus: 400 };
  }
  return await MostrarTurmaPeloID(id);
}

export async function AtualizarTurma(turma: Turma) {
  if (!turma.id || !turma.nome || !turma.ano) {
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (
    typeof turma.id !== "number" ||
    typeof turma.nome !== "string" ||
    typeof turma.ano !== "number"
  ) {
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (!Number.isInteger(turma.id) || turma.id <= 0) {
    return { message: "ID em formato inválido", httpStatus: 400 };
  }
  if (!Number.isInteger(turma.ano)) {
    return { message: "Ano em formato inválido", httpStatus: 400 };
  }
  if (turma.nome.length < 2 || turma.nome.length > 100) {
    return { message: "Tamanho dos dados Inválidos", httpStatus: 400 };
  }
  if (turma.ano < 2000 || turma.ano > new Date().getFullYear() + 1) {
    return { message: "Ano fora do intervalo permitido", httpStatus: 400 };
  }
  return await AtualizarTurmaPeloID(turma);
}

export async function DeletarTurma(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return { message: "Tipo do ID inválido", httpStatus: 400 };
  }
  return await DeletarTurmaPeloID(id);
}