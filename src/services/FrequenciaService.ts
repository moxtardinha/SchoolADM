import type { Frequencia, CriarFrequencia } from "../types/FrequenciaType.js";
import {
  AtualizarFrequenciaPeloID,
  CriarFrequenciaRepositorie,
  DeletarFrequenciaPeloID,
  MostrarFrequencias,
  MostrarFrequenciaPeloID,
  MostrarFrequenciasPeloAlunoID,
} from "../repositories/FrequenciaRepository.js";
import { MostrarAlunoPeloID } from "../repositories/AlunoRepository.js";
import { ProfessorLecionaNaTurmaRepositorie } from "../repositories/ProfessorTurmaRepository.js";

export async function CriarFrequenciaService(
  frequencia: CriarFrequencia,
  usuario: { id: number; cargo: string },
) {
  if (
    typeof frequencia.alunoId !== "number" ||
    typeof frequencia.turmaId !== "number" ||
    typeof frequencia.materiaId !== "number" ||
    !(frequencia.dataAula instanceof Date) ||
    typeof frequencia.status !== "string"
  ) {
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (
    !frequencia.alunoId ||
    !frequencia.turmaId ||
    !frequencia.materiaId ||
    !frequencia.dataAula ||
    !frequencia.status
  ) {
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (
    !Number.isInteger(frequencia.alunoId) ||
    !Number.isInteger(frequencia.turmaId) ||
    !Number.isInteger(frequencia.materiaId) ||
    frequencia.alunoId <= 0 ||
    frequencia.turmaId <= 0 ||
    frequencia.materiaId <= 0
  ) {
    return { message: "IDs em formato inválido", httpStatus: 400 };
  }
  if (
    isNaN(frequencia.dataAula.getTime()) ||
    frequencia.dataAula.getTime() > Date.now()
  ) {
    return { message: "Data da aula inválida", httpStatus: 400 };
  }
  if (!["PRESENTE", "FALTA", "JUSTIFICADA"].includes(frequencia.status)) {
    return { message: "Status de frequência inválido", httpStatus: 400 };
  }
  const aluno = (await MostrarAlunoPeloID(frequencia.alunoId)) as any[];
  if (aluno.length === 0) {
    return { message: "Aluno não encontrado", httpStatus: 404 };
  }
  if (aluno[0].id_turma !== frequencia.turmaId) {
    return { message: "Aluno não pertence a esta turma", httpStatus: 400 };
  }
  if (usuario.cargo === "professor") {
    const vinculo = (await ProfessorLecionaNaTurmaRepositorie(
      usuario.id,
      frequencia.turmaId,
    )) as any[];
    if (vinculo.length === 0) {
      return { message: "Professor não leciona nesta turma", httpStatus: 403 };
    }
  }
  return await CriarFrequenciaRepositorie(frequencia);
}

export async function VerTodasFrequencias() {
  return await MostrarFrequencias();
}

export async function VerFrequenciaPeloID(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return { message: "Tipo do ID inválido!", httpStatus: 400 };
  }
  return await MostrarFrequenciaPeloID(id);
}

export async function VerFrequenciasPeloAluno(alunoId: number) {
  if (!Number.isInteger(alunoId) || alunoId <= 0) {
    return { message: "Tipo do ID inválido!", httpStatus: 400 };
  }
  return await MostrarFrequenciasPeloAlunoID(alunoId);
}

export async function AtualizarFrequencia(
  frequencia: Frequencia,
  usuario: { id: number; cargo: string },
) {
  if (!frequencia.id || !frequencia.status) {
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (
    typeof frequencia.id !== "number" ||
    typeof frequencia.status !== "string"
  ) {
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (!Number.isInteger(frequencia.id) || frequencia.id <= 0) {
    return { message: "ID em formato inválido", httpStatus: 400 };
  }
  if (!["PRESENTE", "FALTA", "JUSTIFICADA"].includes(frequencia.status)) {
    return { message: "Status de frequência inválido", httpStatus: 400 };
  }
  const existente = (await MostrarFrequenciaPeloID(frequencia.id)) as any[];
  if (existente.length === 0) {
    return { message: "Frequência não encontrada", httpStatus: 404 };
  }
  if (usuario.cargo === "professor") {
    const vinculo = (await ProfessorLecionaNaTurmaRepositorie(
      usuario.id,
      existente[0].turma_id,
    )) as any[];
    if (vinculo.length === 0) {
      return { message: "Professor não leciona nesta turma", httpStatus: 403 };
    }
  }
  return await AtualizarFrequenciaPeloID(frequencia);
}

export async function DeletarFrequencia(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return { message: "Tipo do ID inválido", httpStatus: 400 };
  }
  return await DeletarFrequenciaPeloID(id);
}