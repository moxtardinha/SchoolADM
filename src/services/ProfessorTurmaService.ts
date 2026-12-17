import type { ProfessorTurma } from "../types/ProfessorTurmaType.js";
import {
  DesvincularProfessorTurmaRepositorie,
  MostrarProfessoresPelaTurmaID,
  MostrarProfessoresTurmas,
  MostrarTurmasPeloProfessorID,
  VincularProfessorTurmaRepositorie,
} from "../repositories/ProfessorTurmaRepository.js";

export async function VincularProfessorTurmaService(vinculo: ProfessorTurma) {
  if (
    typeof vinculo.professorId !== "number" ||
    typeof vinculo.turmaId !== "number"
  ) {
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (!vinculo.professorId || !vinculo.turmaId) {
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (
    !Number.isInteger(vinculo.professorId) ||
    !Number.isInteger(vinculo.turmaId) ||
    vinculo.professorId <= 0 ||
    vinculo.turmaId <= 0
  ) {
    return { message: "IDs em formato inválido", httpStatus: 400 };
  }
  return await VincularProfessorTurmaRepositorie(vinculo);
}

export async function VerTodosProfessoresTurmas() {
  return await MostrarProfessoresTurmas();
}

export async function VerProfessoresPelaTurma(turmaId: number) {
  if (!Number.isInteger(turmaId) || turmaId <= 0) {
    return { message: "Tipo do ID inválido!", httpStatus: 400 };
  }
  return await MostrarProfessoresPelaTurmaID(turmaId);
}

export async function VerTurmasPeloProfessor(professorId: number) {
  if (!Number.isInteger(professorId) || professorId <= 0) {
    return { message: "Tipo do ID inválido!", httpStatus: 400 };
  }
  return await MostrarTurmasPeloProfessorID(professorId);
}

export async function DesvincularProfessorTurma(vinculo: ProfessorTurma) {
  if (
    !Number.isInteger(vinculo.professorId) ||
    !Number.isInteger(vinculo.turmaId) ||
    vinculo.professorId <= 0 ||
    vinculo.turmaId <= 0
  ) {
    return { message: "IDs em formato inválido", httpStatus: 400 };
  }
  return await DesvincularProfessorTurmaRepositorie(vinculo);
}