import type { Frequencia, CriarFrequencia } from "../types/FrequenciaType.js";
import {
  AtualizarFrequenciaPeloID,
  CriarFrequenciaRepositorie,
  DeletarFrequenciaPeloID,
  MostrarFrequencias,
  MostrarFrequenciaPeloID,
  MostrarFrequenciasPeloAlunoID,
} from "../repositories/FrequenciaRepository.js";

export async function CriarFrequenciaService(frequencia: CriarFrequencia) {
  if (
    typeof frequencia.alunoId !== "number" ||
    typeof frequencia.turmaId !== "number" ||
    typeof frequencia.materiaId !== "number" ||
    !(frequencia.dataAula instanceof Date) ||
    typeof frequencia.status !== "string"
  ) {
    throw new Error("Tipos de dados inválidos");
  }
  if (
    !frequencia.alunoId ||
    !frequencia.turmaId ||
    !frequencia.materiaId ||
    !frequencia.dataAula ||
    !frequencia.status
  ) {
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
  }
  if (
    !Number.isInteger(frequencia.alunoId) ||
    !Number.isInteger(frequencia.turmaId) ||
    !Number.isInteger(frequencia.materiaId) ||
    frequencia.alunoId <= 0 ||
    frequencia.turmaId <= 0 ||
    frequencia.materiaId <= 0
  ) {
    throw new Error("IDs em formato inválido");
  }
  if (
    isNaN(frequencia.dataAula.getTime()) ||
    frequencia.dataAula.getTime() > Date.now()
  ) {
    throw new Error("Data da aula inválida");
  }
  if (!["PRESENTE", "FALTA", "JUSTIFICADA"].includes(frequencia.status)) {
    throw new Error("Status de frequência inválido");
  }
  return await CriarFrequenciaRepositorie(frequencia);
}

export async function VerTodasFrequencias() {
  return await MostrarFrequencias();
}

export async function VerFrequenciaPeloID(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido!");
  }
  return await MostrarFrequenciaPeloID(id);
}

export async function VerFrequenciasPeloAluno(alunoId: number) {
  if (!Number.isInteger(alunoId) || alunoId <= 0) {
    throw new Error("Tipo do ID inválido!");
  }
  return await MostrarFrequenciasPeloAlunoID(alunoId);
}

export async function AtualizarFrequencia(frequencia: Frequencia) {
  if (!frequencia.id || !frequencia.status) {
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
  }
  if (
    typeof frequencia.id !== "number" ||
    typeof frequencia.status !== "string"
  ) {
    throw new Error("Tipos de dados inválidos");
  }
  if (!Number.isInteger(frequencia.id) || frequencia.id <= 0) {
    throw new Error("ID em formato inválido");
  }
  if (!["PRESENTE", "FALTA", "JUSTIFICADA"].includes(frequencia.status)) {
    throw new Error("Status de frequência inválido");
  }
  return await AtualizarFrequenciaPeloID(frequencia);
}

export async function DeletarFrequencia(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido");
  }
  return await DeletarFrequenciaPeloID(id);
}