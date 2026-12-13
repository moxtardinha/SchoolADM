import type { Diretor, CriarDiretor } from "../types/DiretorType.js";
import db from "../db/database.js";

export async function CriarDiretorRepositorie(diretor: CriarDiretor) {
  const [query] = await db.execute(
    "INSERT INTO diretores(nome,cpf,telefone,email,senha,rua,bairro,cidade) VALUES (?,?,?,?,?,?,?,?)",
    [
      diretor.nome,
      diretor.cpf,
      diretor.telefone,
      diretor.email,
      diretor.senha,
      diretor.endereco.rua,
      diretor.endereco.bairro,
      diretor.endereco.cidade,
    ],
  );
  return query;
}

export async function MostrarDiretores() {
    const [query] = await db.execute(`
        SELECT 
            id,
            nome,
            cpf,
            telefone,
            email,
            rua,
            bairro,
            cidade,
            cadastrado_em,
            ativo
        FROM diretores
    `);

    return query;
}

export async function MostrarDiretorPeloID(id: number) {
    const [query] = await db.execute(`
        SELECT 
            id,
            nome,
            cpf,
            telefone,
            email,
            rua,
            bairro,
            cidade,
            cadastrado_em,
            ativo
        FROM diretores
        WHERE id = ?
    `, [id]);

    return query;
}

export async function AtualizarDiretorPeloID(diretor: Diretor) {
  const [query] = await db.execute(
    "UPDATE diretores SET nome=?,cpf=?,telefone=?,email=?,rua=?,bairro=?,cidade=? WHERE id=?",
    [
      diretor.nome,
      diretor.cpf,
      diretor.telefone,
      diretor.email,
      diretor.endereco.rua,
      diretor.endereco.bairro,
      diretor.endereco.cidade,
      diretor.id,
    ],
  );
  return query;
}

export async function AtualizarSenhaDiretorPeloID(
  id: number,
  novasenha: string,
) {
  const [query] = await db.execute("UPDATE diretores SET senha=? WHERE id=?", [
    novasenha,
    id,
  ]);
  return query;
}

export async function DeletarDiretorPeloID(id: number) {
  const [query] = await db.execute("DELETE FROM diretores WHERE id=?", [id]);
  return query;
}