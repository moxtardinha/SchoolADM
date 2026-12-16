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
    throw new Error("Tipos de dados inválidos");
  }
  if (!turma.nome || !turma.ano) {
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
  }
  if (!Number.isInteger(turma.ano)) {
    throw new Error("Ano em formato inválido");
  }
  if (turma.nome.length < 2 || turma.nome.length > 100) {
    throw new Error("Tamanho dos dados Inválidos");
  }
  if (turma.ano < 2000 || turma.ano > new Date().getFullYear() + 1) {
    throw new Error("Ano fora do intervalo permitido");
  }
  return await CriarTurmaRepositorie(turma);
}

export async function VerTodasTurmas() {
  return await MostrarTurmas();
}

export async function VerTurmaPeloID(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido!");
  }
  return await MostrarTurmaPeloID(id);
}

export async function AtualizarTurma(turma: Turma) {
  if (!turma.id || !turma.nome || !turma.ano) {
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
  }
  if (
    typeof turma.id !== "number" ||
    typeof turma.nome !== "string" ||
    typeof turma.ano !== "number"
  ) {
    throw new Error("Tipos de dados inválidos");
  }
  if (!Number.isInteger(turma.id) || turma.id <= 0) {
    throw new Error("ID em formato inválido");
  }
  if (!Number.isInteger(turma.ano)) {
    throw new Error("Ano em formato inválido");
  }
  if (turma.nome.length < 2 || turma.nome.length > 100) {
    throw new Error("Tamanho dos dados Inválidos");
  }
  if (turma.ano < 2000 || turma.ano > new Date().getFullYear() + 1) {
    throw new Error("Ano fora do intervalo permitido");
  }
  return await AtualizarTurmaPeloID(turma);
}

export async function DeletarTurma(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido");
  }
  return await DeletarTurmaPeloID(id);
}