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
    return { message: "CPF ou senha inválidos", httpStatus: 401 };
  }
  const diretor = await LogarDiretorRepository(cpfdiretor);
  if (!diretor) {
    return { message: "CPF ou senha inválidos", httpStatus: 401 };
  }
  const senhaCorreta = await argon2.verify(diretor.senha, senha);
  if (!senhaCorreta) {
    return { message: "CPF ou senha inválidos", httpStatus: 401 };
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
    return { message: "CPF ou senha inválidos", httpStatus: 401 };
  }
  const professor = await LogarProfessorRepository(cpfprofessor);
  if (!professor) {
    return { message: "CPF ou senha inválidos", httpStatus: 401 };
  }
  const senhaCorreta = await argon2.verify(professor.senha, senha);
  if (!senhaCorreta) {
    return { message: "CPF ou senha inválidos", httpStatus: 401 };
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
    return { message: "CPF inválido", httpStatus: 400 };
  }
  const resultado = await AtivarDiretorRepository(cpfdiretor);
  if (resultado.affectedRows === 0) {
    return { message: "Diretor não encontrado", httpStatus: 404 };
  }
  return { message: "Diretor ativado" };
}

export async function AtivarProfessorService(cpfprofessor: string) {
  if (
    typeof cpfprofessor !== "string" ||
    cpfprofessor.length !== 11 ||
    !cpf.isValid(cpfprofessor)
  ) {
    return { message: "CPF inválido", httpStatus: 400 };
  }
  const resultado = await AtivarProfessorRepository(cpfprofessor);
  if (resultado.affectedRows === 0) {
    return { message: "Professor não encontrado", httpStatus: 404 };
  }
  return { message: "Professor ativado" };
}

export async function InativarDiretorService(cpfdiretor: string) {
  if (
    typeof cpfdiretor !== "string" ||
    cpfdiretor.length !== 11 ||
    !cpf.isValid(cpfdiretor)
  ) {
    return { message: "CPF inválido", httpStatus: 400 };
  }
  const alvoAtivo = await LogarDiretorRepository(cpfdiretor);
  if (alvoAtivo && (await ContarDiretoresAtivosRepository()) <= 1) {
    return { message: "Não é possível inativar o último diretor ativo", httpStatus: 409 };
  }
  const resultado = await InativarDiretorRepository(cpfdiretor);
  if (resultado.affectedRows === 0) {
    return { message: "Diretor não encontrado", httpStatus: 404 };
  }
  return { message: "Diretor inativado" };
}

export async function InativarProfessorService(cpfprofessor: string) {
  if (
    typeof cpfprofessor !== "string" ||
    cpfprofessor.length !== 11 ||
    !cpf.isValid(cpfprofessor)
  ) {
    return { message: "CPF inválido", httpStatus: 400 };
  }
  const resultado = await InativarProfessorRepository(cpfprofessor);
  if (resultado.affectedRows === 0) {
    return { message: "Professor não encontrado", httpStatus: 404 };
  }
  return { message: "Professor inativado" };
}

export async function ListarDiretoresPendentesService() {
  return await ListarDiretoresPendentesRepository();
}

export async function ListarProfessoresPendentesService() {
  return await ListarProfessoresPendentesRepository();
}