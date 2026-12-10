import type { Professor, CriarProfessor } from "../types/ProfessorType.js";
import db from "../db/database.js";

export async function CriarProfessorRepositorie(professor: CriarProfessor) {
  const [query] = await db.execute(
    "INSERT INTO professores(nome,cpf,telefone,email,senha,rua,bairro,cidade) VALUES (?,?,?,?,?,?,?,?)",
    [
      professor.nome,
      professor.cpf,
      professor.telefone,
      professor.email,
      professor.senha,
      professor.endereco.rua,
      professor.endereco.bairro,
      professor.endereco.cidade,
    ],
  );
  return query;
}
export async function MostrarProfessores() {
  const [query] = await db.execute("SELECT * FROM professores");
  return query;
}

export async function MostrarProfessorPeloID(id: number) {
  const [query] = await db.execute("SELECT * FROM professores WHERE id=?", [
    id,
  ]);
  return query;
}

export async function AtualizarProfessorPeloID(professor: Professor) {
  const [query] = await db.execute(
    "UPDATE professores SET nome=?,cpf=?,telefone=?,email=?,rua=?,bairro=?,cidade=? WHERE ID=?",
    [
      professor.nome,
      professor.cpf,
      professor.telefone,
      professor.email,
      professor.endereco.rua,
      professor.endereco.bairro,
      professor.endereco.cidade,
      professor.id,
    ],
  );
  return query;
}

export async function AtualizarSenhaProfessorPeloID(
  id: number,
  novasenha: string
) {
  const [query] = await db.execute(
    "UPDATE professores SET senha=? WHERE id=?",
    [novasenha, id],
  );
  return query;
}
export async function DeletarProfessorPeloID(id: number) {
  const [query] = await db.execute("DELETE FROM professores WHERE id=?", [id]);
  return query;
}
