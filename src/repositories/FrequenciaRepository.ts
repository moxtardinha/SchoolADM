import type { Frequencia, CriarFrequencia } from "../types/FrequenciaType.js";
import db from "../db/database.js";

export async function CriarFrequenciaRepositorie(frequencia: CriarFrequencia) {
  const [query] = await db.execute(
    "INSERT INTO frequencias(aluno_id,turma_id,materia_id,data_aula,status) VALUES (?,?,?,?,?)",
    [
      frequencia.alunoId,
      frequencia.turmaId,
      frequencia.materiaId,
      frequencia.dataAula,
      frequencia.status,
    ],
  );
  return query;
}

export async function MostrarFrequencias() {
  const [query] = await db.execute("SELECT * FROM frequencias");
  return query;
}

export async function MostrarFrequenciaPeloID(id: number) {
  const [query] = await db.execute("SELECT * FROM frequencias WHERE id=?", [id]);
  return query;
}

export async function MostrarFrequenciasPeloAlunoID(alunoId: number) {
  const [query] = await db.execute(
    "SELECT * FROM frequencias WHERE aluno_id=?",
    [alunoId],
  );
  return query;
}

export async function AtualizarFrequenciaPeloID(
  frequencia: Pick<Frequencia, "id" | "status">,
) {
  const [query] = await db.execute(
    "UPDATE frequencias SET status=? WHERE id=?",
    [frequencia.status, frequencia.id],
  );
  return query;
}

export async function DeletarFrequenciaPeloID(id: number) {
  const [query] = await db.execute("DELETE FROM frequencias WHERE id=?", [id]);
  return query;
}