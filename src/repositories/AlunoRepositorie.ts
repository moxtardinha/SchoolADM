import type { Aluno, CriarAluno } from "../types/AlunoType.js";
import db from "../db/database.js";

export async function CriarAlunoRepositorie(aluno: CriarAluno) {
  const [query] = await db.execute(
    "INSERT INTO alunos(nome,cpf,telefone,email,data_nascimento,rua,bairro,cidade) VALUES (?,?,?,?,?,?,?,?)",
    [
      aluno.nome,
      aluno.cpf,
      aluno.telefone,
      aluno.email,
      aluno.dataNascimento,
      aluno.endereco.rua,
      aluno.endereco.bairro,
      aluno.endereco.cidade,
    ],
  );
  return query;
}

export async function MostrarAlunos() {
  const [query] = await db.execute("SELECT * FROM alunos");
  return query;
}

export async function MostrarAlunoPeloID(id: number) {
  const [query] = await db.execute("SELECT * FROM alunos WHERE id=?", [id]);
  return query;
}

export async function AtualizarAlunoPeloID(aluno: Aluno) {
  const [query] = await db.execute(
    "UPDATE alunos SET nome=?,cpf=?,telefone=?,email=?,data_nascimento=?,rua=?,bairro=?,cidade=? WHERE id=?",
    [
      aluno.nome,
      aluno.cpf,
      aluno.telefone,
      aluno.email,
      aluno.dataNascimento,
      aluno.endereco.rua,
      aluno.endereco.bairro,
      aluno.endereco.cidade,
      aluno.id,
    ],
  );
  return query;
}
export default async function AtribuirTurma(id: number, id_turma: number) {
  if (!id || !id_turma || !Number.isInteger(id) || !Number.isInteger(id_turma) || id <= 0 || id_turma <= 0) {
    throw new Error("IDs de tipo inválido")
  }
  const [query] = await db.execute("UPDATE alunos SET id_turma = ? WHERE id=?", [
    id_turma,
    id,
  ]);
  return query
}
export async function DeletarAlunoPeloID(id: number) {
  const [query] = await db.execute("DELETE FROM alunos WHERE id=?", [id]);
  return query;
}
