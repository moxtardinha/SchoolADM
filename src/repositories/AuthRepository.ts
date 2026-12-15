import type { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../db/database.js";
import type { DiretorLogin } from "../types/DiretorType.js";
import type { ProfessorLogin } from "../types/ProfessorType.js";

export async function LogarDiretorRepository(cpf: string) {
    const [query] = await db.execute<DiretorLogin[]>("SELECT id, senha, cpf FROM diretores WHERE cpf=? AND ativo=true", [cpf]);
    return query[0] ?? null;
}

export async function LogarProfessorRepository(cpf: string) {
    const [query] = await db.execute<ProfessorLogin[]>("SELECT id, senha, cpf FROM professores WHERE cpf=? AND ativo=true", [cpf]);
    return query[0] ?? null;
}

export async function AtivarDiretorRepository(cpf: string) {
    const [query] = await db.execute<ResultSetHeader>("UPDATE diretores SET ativo=true WHERE cpf=?", [cpf]);
    return query;
}

export async function AtivarProfessorRepository(cpf: string) {
    const [query] = await db.execute<ResultSetHeader>("UPDATE professores SET ativo=true WHERE cpf=?", [cpf]);
    return query;
}

export async function InativarDiretorRepository(cpf: string) {
    const [query] = await db.execute<ResultSetHeader>("UPDATE diretores SET ativo=false WHERE cpf=?", [cpf]);
    return query;
}

export async function InativarProfessorRepository(cpf: string) {
    const [query] = await db.execute<ResultSetHeader>("UPDATE professores SET ativo=false WHERE cpf=?", [cpf]);
    return query;
}

export async function DiretorEstaAtivoRepository(id: number) {
    const [query] = await db.execute<RowDataPacket[]>("SELECT id FROM diretores WHERE id=? AND ativo=true", [id]);
    return query.length > 0;
}

export async function ProfessorEstaAtivoRepository(id: number) {
    const [query] = await db.execute<RowDataPacket[]>("SELECT id FROM professores WHERE id=? AND ativo=true", [id]);
    return query.length > 0;
}

export async function ContarDiretoresAtivosRepository() {
    const [query] = await db.execute<RowDataPacket[]>("SELECT COUNT(*) AS total FROM diretores WHERE ativo=true");
    return Number(query[0]?.total ?? 0);
}

export async function ListarDiretoresPendentesRepository() {
    const [query] = await db.execute<RowDataPacket[]>("SELECT id, nome, cpf, cadastrado_em FROM diretores WHERE ativo=false");
    return query;
}

export async function ListarProfessoresPendentesRepository() {
    const [query] = await db.execute<RowDataPacket[]>("SELECT id, nome, cpf, cadastrado_em FROM professores WHERE ativo=false");
    return query;
}