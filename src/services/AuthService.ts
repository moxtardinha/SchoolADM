import {
  LogarDiretorRepository,
  LogarProfessorRepository,
  AtivarDiretorRepository,
  AtivarProfessorRepository,
  InativarDiretorRepository,
  InativarProfessorRepository,
  ContarDiretoresAtivosRepository,
  ListarDiretoresPendentesRepository,
  ListarProfessoresPendentesRepository,
} from "../repositories/AuthRepository.js";
import { cpf } from "cpf-cnpj-validator";
import argon2 from "argon2";
import { gerarToken } from "../utils/jwt.js";

export async function LoginDiretorService(cpfdiretor: string, senha: string) {
  if (
    typeof cpfdiretor !== "string" ||
    typeof senha !== "string" ||
    cpfdiretor.length !== 11 ||
    !cpf.isValid(cpfdiretor) ||
    senha.length < 5 ||
    senha.length > 128
  ) {
    throw new Error("CPF ou senha inválidos");
  }
  const diretor = await LogarDiretorRepository(cpfdiretor);
  if (!diretor) {
    throw new Error("CPF ou senha inválidos");
  }
  const senhaCorreta = await argon2.verify(diretor.senha, senha);
  if (!senhaCorreta) {
    throw new Error("CPF ou senha inválidos");
  }
  const jwttoken = await gerarToken(diretor.id, "diretor");
  return {
    usuario: { id: diretor.id, perfil: "diretor" },
    jwttoken,
  };
}
export async function LoginProfessorService(cpfprofessor: string, senha: string) {
  if (
    typeof cpfprofessor !== "string" ||
    typeof senha !== "string" ||
    cpfprofessor.length !== 11 ||
    !cpf.isValid(cpfprofessor) ||
    senha.length < 5 ||
    senha.length > 128
  ) {
    throw new Error("CPF ou senha inválidos");
  }
  const professor = await LogarProfessorRepository(cpfprofessor);
  const hash = professor ? professor.senha : await argon2.hash(senha);
  const senhaCorreta = await argon2.verify(hash, senha);
  if (!professor || !senhaCorreta) {
    throw new Error("CPF ou senha inválidos");
  }
  const jwttoken = await gerarToken(professor.id, "professor");
  return {
    usuario: { id: professor.id, perfil: "professor" },
    jwttoken,
  };
}

export async function AtivarDiretorService(cpfdiretor: string) {
  if (
    typeof cpfdiretor !== "string" ||
    cpfdiretor.length !== 11 ||
    !cpf.isValid(cpfdiretor)
  ) {
    throw new Error("CPF inválido");
  }
  const resultado = await AtivarDiretorRepository(cpfdiretor);
  if (resultado.affectedRows === 0) {
    throw new Error("Diretor não encontrado");
  }
  return { message: "Diretor ativado" };
}

export async function AtivarProfessorService(cpfprofessor: string) {
  if (
    typeof cpfprofessor !== "string" ||
    cpfprofessor.length !== 11 ||
    !cpf.isValid(cpfprofessor)
  ) {
    throw new Error("CPF inválido");
  }
  const resultado = await AtivarProfessorRepository(cpfprofessor);
  if (resultado.affectedRows === 0) {
    throw new Error("Professor não encontrado");
  }
  return { message: "Professor ativado" };
}

export async function InativarDiretorService(cpfdiretor: string) {
  if (
    typeof cpfdiretor !== "string" ||
    cpfdiretor.length !== 11 ||
    !cpf.isValid(cpfdiretor)
  ) {
    throw new Error("CPF inválido");
  }
  const alvoAtivo = await LogarDiretorRepository(cpfdiretor);
  if (alvoAtivo && (await ContarDiretoresAtivosRepository()) <= 1) {
    throw new Error("Não é possível inativar o último diretor ativo");
  }
  const resultado = await InativarDiretorRepository(cpfdiretor);
  if (resultado.affectedRows === 0) {
    throw new Error("Diretor não encontrado");
  }
  return { message: "Diretor inativado" };
}

export async function InativarProfessorService(cpfprofessor: string) {
  if (
    typeof cpfprofessor !== "string" ||
    cpfprofessor.length !== 11 ||
    !cpf.isValid(cpfprofessor)
  ) {
    throw new Error("CPF inválido");
  }
  const resultado = await InativarProfessorRepository(cpfprofessor);
  if (resultado.affectedRows === 0) {
    throw new Error("Professor não encontrado");
  }
  return { message: "Professor inativado" };
}

export async function ListarDiretoresPendentesService() {
  return await ListarDiretoresPendentesRepository();
}

export async function ListarProfessoresPendentesService() {
  return await ListarProfessoresPendentesRepository();
}