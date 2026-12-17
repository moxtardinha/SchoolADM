import type { ProfessorTurma } from "../types/ProfessorTurmaType.js";
import db from "../db/database.js";

export async function VincularProfessorTurmaRepositorie(vinculo: ProfessorTurma) {
  const [query] = await db.execute(
    "INSERT INTO professores_turmas(professor_id,turma_id) VALUES (?,?)",
    [vinculo.professorId, vinculo.turmaId],
  );
  return query;
}

export async function MostrarProfessoresTurmas() {
  const [query] = await db.execute("SELECT * FROM professores_turmas");
  return query;
}

export async function MostrarProfessoresPelaTurmaID(turmaId: number) {
  const [query] = await db.execute(
    "SELECT * FROM professores_turmas WHERE turma_id=?",
    [turmaId],
  );
  return query;
}

export async function MostrarTurmasPeloProfessorID(professorId: number) {
  const [query] = await db.execute(
    "SELECT * FROM professores_turmas WHERE professor_id=?",
    [professorId],
  );
  return query;
}

export async function DesvincularProfessorTurmaRepositorie(vinculo: ProfessorTurma) {
  const [query] = await db.execute(
    "DELETE FROM professores_turmas WHERE professor_id=? AND turma_id=?",
    [vinculo.professorId, vinculo.turmaId],
  );
  return query;
}
export async function ProfessorLecionaNaTurmaRepositorie(professorId: number, turmaId: number) {
  const [query] = await db.execute(
    "SELECT professor_id FROM professores_turmas WHERE professor_id=? AND turma_id=?",
    [professorId, turmaId],
  );
  return query;
}