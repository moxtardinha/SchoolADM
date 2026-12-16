import type { Ocorrencia, CriarOcorrencia } from "../types/OcorrenciaType.js";
import db from "../db/database.js";

export async function CriarOcorrenciaRepositorie(ocorrencia: CriarOcorrencia) {
  const [query] = await db.execute(
    "INSERT INTO ocorrencias(aluno_id,turma_id,professor_id,titulo,descricao,tipo) VALUES (?,?,?,?,?,?)",
    [
      ocorrencia.alunoId,
      ocorrencia.turmaId,
      ocorrencia.professorId,
      ocorrencia.titulo,
      ocorrencia.descricao,
      ocorrencia.tipo,
    ],
  );
  return query;
}

export async function MostrarOcorrencias() {
  const [query] = await db.execute("SELECT * FROM ocorrencias");
  return query;
}

export async function MostrarOcorrenciaPeloID(id: number) {
  const [query] = await db.execute("SELECT * FROM ocorrencias WHERE id=?", [id]);
  return query;
}

export async function MostrarOcorrenciasPeloAlunoID(alunoId: number) {
  const [query] = await db.execute(
    "SELECT * FROM ocorrencias WHERE aluno_id=?",
    [alunoId],
  );
  return query;
}

export async function AtualizarOcorrenciaPeloID(
  ocorrencia: Pick<Ocorrencia, "id" | "titulo" | "descricao" | "tipo">,
) {
  const [query] = await db.execute(
    "UPDATE ocorrencias SET titulo=?,descricao=?,tipo=? WHERE id=?",
    [ocorrencia.titulo, ocorrencia.descricao, ocorrencia.tipo, ocorrencia.id],
  );
  return query;
}

export async function DeletarOcorrenciaPeloID(id: number) {
  const [query] = await db.execute("DELETE FROM ocorrencias WHERE id=?", [id]);
  return query;
}