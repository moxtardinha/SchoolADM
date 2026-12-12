import type { Professor, CriarProfessor } from "../types/ProfessorType.js";
import argon2 from "argon2";
import validator from "validator";
import { cpf } from "cpf-cnpj-validator";
import {
  AtualizarProfessorPeloID,
  AtualizarSenhaProfessorPeloID,
  CriarProfessorRepositorie,
  DeletarProfessorPeloID,
  MostrarProfessores,
  MostrarProfessorPeloID,
} from "../repositories/ProfessorRepositorie.js";

export async function CriarProfessorService(professor: CriarProfessor) {
  if (
    typeof professor.nome !== "string" ||
    typeof professor.cpf !== "string" ||
    typeof professor.telefone !== "string" ||
    typeof professor.email !== "string" ||
    typeof professor.senha !== "string" ||
    typeof professor.endereco !== "object" ||
    professor.endereco === null ||
    typeof professor.endereco.rua !== "string" ||
    typeof professor.endereco.bairro !== "string" ||
    typeof professor.endereco.cidade !== "string"
  ) {
    throw new Error("Tipos de dados inválidos");
  }
  if (
    !professor.nome ||
    !professor.cpf ||
    !professor.email ||
    !professor.endereco ||
    !professor.telefone ||
    !professor.senha ||
    !professor.endereco.rua ||
    !professor.endereco.bairro ||
    !professor.endereco.cidade
  ) {
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
  }
  if (!cpf.isValid(professor.cpf)) {
    throw new Error("CPF Em formato inválido");
  }
  if (
    !validator.isEmail(professor.email) ||
    !validator.isMobilePhone(professor.telefone, "pt-BR")
  ) {
    throw new Error(
      "Email ou senha em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
    );
  }
  if (
    professor.cpf.length !== 11 ||
    professor.telefone.length !== 11 ||
    professor.nome.length < 5 ||
    professor.senha.length < 5
  ) {
    throw new Error("Tamanho dos dados Inválidos");
  }
  const senhahash = await argon2.hash(professor.senha);
  professor.senha = senhahash;
  return await CriarProfessorRepositorie(professor);
}
export async function VerTodosProfessores() {
  return await MostrarProfessores();
}

export async function VerProfessorPeloID(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido!");
  }
  return await MostrarProfessorPeloID(id);
}

export async function AtualizarProfessor(professor: Professor) {
  if (
    !professor.id ||
    !professor.nome ||
    !professor.cpf ||
    !professor.email ||
    !professor.endereco ||
    !professor.telefone ||
    !professor.endereco.rua ||
    !professor.endereco.bairro ||
    !professor.endereco.cidade
  ) {
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
  }
  if (
    typeof professor.id !== "number" ||
    typeof professor.nome !== "string" ||
    typeof professor.cpf !== "string" ||
    typeof professor.telefone !== "string" ||
    typeof professor.email !== "string" ||
    typeof professor.endereco !== "object" ||
    professor.endereco === null ||
    typeof professor.endereco.rua !== "string" ||
    typeof professor.endereco.bairro !== "string" ||
    typeof professor.endereco.cidade !== "string"
  ) {
    throw new Error("Tipos de dados inválidos");
  }
  if (!cpf.isValid(professor.cpf)) {
    throw new Error("CPF Em formato inválido");
  }
  if (professor.id <= 0) {
    throw new Error("ID em formato inválido")
  }
  if (
    !validator.isEmail(professor.email) ||
    !validator.isMobilePhone(professor.telefone, "pt-BR")
  ) {
    throw new Error(
      "Email ou senha em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
    );
  }
  if (
    professor.cpf.length !== 11 ||
    professor.telefone.length !== 11 ||
    professor.nome.length < 5
  ) {
    throw new Error("Tamanho dos dados Inválidos");
  }
  return await AtualizarProfessorPeloID(professor);
}

export async function MudarSenhaProfessor(id: number, senha: string) {
  if (!Number.isInteger(id) || !senha || id <= 0 || typeof senha !== "string") {
    throw new Error("ID ou Senha em tipos inválidos!");
  }
  if (senha.length < 5) {
    throw new Error("Senha com menos de 5 caracteres não suportada");
  }
  const novasenha = await argon2.hash(senha);
  return await AtualizarSenhaProfessorPeloID(id, novasenha);
}

export async function DeletarProfessor(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido");
  }
  return await DeletarProfessorPeloID(id);
}
