import type { Ocorrencia, CriarOcorrencia } from "../types/OcorrenciaType.js";
import {
  AtualizarOcorrenciaPeloID,
  CriarOcorrenciaRepositorie,
  DeletarOcorrenciaPeloID,
  MostrarOcorrencias,
  MostrarOcorrenciaPeloID,
  MostrarOcorrenciasPeloAlunoID,
} from "../repositories/OcorrenciaRepository.js";

export async function CriarOcorrenciaService(ocorrencia: CriarOcorrencia) {
  if (
    typeof ocorrencia.alunoId !== "number" ||
    typeof ocorrencia.turmaId !== "number" ||
    typeof ocorrencia.professorId !== "number" ||
    typeof ocorrencia.titulo !== "string" ||
    typeof ocorrencia.descricao !== "string" ||
    typeof ocorrencia.tipo !== "string"
  ) {
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (
    !ocorrencia.alunoId ||
    !ocorrencia.turmaId ||
    !ocorrencia.professorId ||
    !ocorrencia.titulo ||
    !ocorrencia.descricao ||
    !ocorrencia.tipo
  ) {
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (
    !Number.isInteger(ocorrencia.alunoId) ||
    !Number.isInteger(ocorrencia.turmaId) ||
    !Number.isInteger(ocorrencia.professorId) ||
    ocorrencia.alunoId <= 0 ||
    ocorrencia.turmaId <= 0 ||
    ocorrencia.professorId <= 0
  ) {
    return { message: "IDs em formato inválido", httpStatus: 400 };
  }
  if (
    !["DISCIPLINAR", "PEDAGOGICA", "POSITIVA", "OUTRA"].includes(ocorrencia.tipo)
  ) {
    return { message: "Tipo de ocorrência inválido", httpStatus: 400 };
  }
  if (
    ocorrencia.titulo.length < 3 ||
    ocorrencia.titulo.length > 150 ||
    ocorrencia.descricao.length < 5 ||
    ocorrencia.descricao.length > 2000
  ) {
    return { message: "Tamanho dos dados Inválidos", httpStatus: 400 };
  }
  return await CriarOcorrenciaRepositorie(ocorrencia);
}

export async function VerTodasOcorrencias() {
  return await MostrarOcorrencias();
}

export async function VerOcorrenciaPeloID(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return { message: "Tipo do ID inválido!", httpStatus: 400 };
  }
  return await MostrarOcorrenciaPeloID(id);
}

export async function VerOcorrenciasPeloAluno(alunoId: number) {
  if (!Number.isInteger(alunoId) || alunoId <= 0) {
    return { message: "Tipo do ID inválido!", httpStatus: 400 };
  }
  return await MostrarOcorrenciasPeloAlunoID(alunoId);
}

export async function AtualizarOcorrencia(ocorrencia: Ocorrencia) {
  if (
    !ocorrencia.id ||
    !ocorrencia.titulo ||
    !ocorrencia.descricao ||
    !ocorrencia.tipo
  ) {
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (
    typeof ocorrencia.id !== "number" ||
    typeof ocorrencia.titulo !== "string" ||
    typeof ocorrencia.descricao !== "string" ||
    typeof ocorrencia.tipo !== "string"
  ) {
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (!Number.isInteger(ocorrencia.id) || ocorrencia.id <= 0) {
    return { message: "ID em formato inválido", httpStatus: 400 };
  }
  if (
    !["DISCIPLINAR", "PEDAGOGICA", "POSITIVA", "OUTRA"].includes(ocorrencia.tipo)
  ) {
    return { message: "Tipo de ocorrência inválido", httpStatus: 400 };
  }
  if (
    ocorrencia.titulo.length < 3 ||
    ocorrencia.titulo.length > 150 ||
    ocorrencia.descricao.length < 5 ||
    ocorrencia.descricao.length > 2000
  ) {
    return { message: "Tamanho dos dados Inválidos", httpStatus: 400 };
  }
  return await AtualizarOcorrenciaPeloID(ocorrencia);
}

export async function DeletarOcorrencia(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return { message: "Tipo do ID inválido", httpStatus: 400 };
  }
  return await DeletarOcorrenciaPeloID(id);
}