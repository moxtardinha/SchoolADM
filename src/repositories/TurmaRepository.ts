import type { Turma, CriarTurma } from "../types/TurmaType.js";
import db from "../db/database.js";

export async function CriarTurmaRepositorie(turma: CriarTurma) {
  const [query] = await db.execute(
    "INSERT INTO turmas(nome,ano) VALUES (?,?)",
    [turma.nome, turma.ano],
  );
  return query;
}

export async function MostrarTurmas() {
  const [query] = await db.execute("SELECT * FROM turmas");
  return query;
}

export async function MostrarTurmaPeloID(id: number) {
  const [query] = await db.execute("SELECT * FROM turmas WHERE id=?", [id]);
  return query;
}

export async function AtualizarTurmaPeloID(turma: Turma) {
  const [query] = await db.execute(
    "UPDATE turmas SET nome=?,ano=? WHERE id=?",
    [turma.nome, turma.ano, turma.id],
  );
  return query;
}

export async function DeletarTurmaPeloID(id: number) {
  const [query] = await db.execute("DELETE FROM turmas WHERE id=?", [id]);
  return query;
}