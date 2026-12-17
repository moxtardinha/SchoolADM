import type { Aluno, CriarAluno } from "../types/AlunoType.js";
import validator from "validator";
import { cpf } from "cpf-cnpj-validator";
import {
  AtualizarAlunoPeloID,
  CriarAlunoRepositorie,
  DeletarAlunoPeloID,
  MostrarAlunos,
  MostrarAlunoPeloID,
  AtribuirTurmaPeloID,
} from "../repositories/AlunoRepository.js";

export async function CriarAlunoService(aluno: CriarAluno) {
  if (
    typeof aluno.nome !== "string" ||
    typeof aluno.cpf !== "string" ||
    typeof aluno.telefone !== "string" ||
    typeof aluno.email !== "string" ||
    !(aluno.dataNascimento instanceof Date) ||
    typeof aluno.endereco !== "object" ||
    aluno.endereco === null ||
    typeof aluno.endereco.rua !== "string" ||
    typeof aluno.endereco.bairro !== "string" ||
    typeof aluno.endereco.cidade !== "string"
  ) {
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (
    !aluno.nome ||
    !aluno.cpf ||
    !aluno.email ||
    !aluno.endereco ||
    !aluno.telefone ||
    !aluno.dataNascimento ||
    !aluno.endereco.rua ||
    !aluno.endereco.bairro ||
    !aluno.endereco.cidade
  ) {
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (!cpf.isValid(aluno.cpf)) {
    return { message: "CPF Em formato inválido", httpStatus: 400 };
  }
  if (
    !validator.isEmail(aluno.email) ||
    !validator.isMobilePhone(aluno.telefone, "pt-BR")
  ) {
    return {
      message: "Email ou telefone em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
      httpStatus: 400,
    };
  }
  if (
    isNaN(aluno.dataNascimento.getTime()) ||
    aluno.dataNascimento.getTime() > Date.now()
  ) {
    return { message: "Data de nascimento inválida", httpStatus: 400 };
  }
  if (
    aluno.cpf.length !== 11 ||
    aluno.telefone.length !== 11 ||
    aluno.nome.length < 5
  ) {
    return { message: "Tamanho dos dados Inválidos", httpStatus: 400 };
  }
  return await CriarAlunoRepositorie(aluno);
}

export async function VerTodosAlunos() {
  return await MostrarAlunos();
}

export async function VerAlunoPeloID(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return { message: "Tipo do ID inválido!", httpStatus: 400 };
  }
  return await MostrarAlunoPeloID(id);
}

export async function AtualizarAluno(aluno: Aluno) {
  if (
    !aluno.id ||
    !aluno.nome ||
    !aluno.cpf ||
    !aluno.email ||
    !aluno.endereco ||
    !aluno.telefone ||
    !aluno.dataNascimento ||
    !aluno.endereco.rua ||
    !aluno.endereco.bairro ||
    !aluno.endereco.cidade
  ) {
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (
    typeof aluno.id !== "number" ||
    typeof aluno.nome !== "string" ||
    typeof aluno.cpf !== "string" ||
    typeof aluno.telefone !== "string" ||
    typeof aluno.email !== "string" ||
    !(aluno.dataNascimento instanceof Date) ||
    typeof aluno.endereco !== "object" ||
    aluno.endereco === null ||
    typeof aluno.endereco.rua !== "string" ||
    typeof aluno.endereco.bairro !== "string" ||
    typeof aluno.endereco.cidade !== "string"
  ) {
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (!cpf.isValid(aluno.cpf)) {
    return { message: "CPF Em formato inválido", httpStatus: 400 };
  }
  if (
    !validator.isEmail(aluno.email) ||
    !validator.isMobilePhone(aluno.telefone, "pt-BR")
  ) {
    return {
      message: "Email ou telefone em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
      httpStatus: 400,
    };
  }
  if (
    isNaN(aluno.dataNascimento.getTime()) ||
    aluno.dataNascimento.getTime() > Date.now()
  ) {
    return { message: "Data de nascimento inválida", httpStatus: 400 };
  }
  if (!Number.isInteger(aluno.id) || aluno.id <= 0) {
    return { message: "Tipo do ID inválido", httpStatus: 400 };
  }
  if (
    aluno.cpf.length !== 11 ||
    aluno.telefone.length !== 11 ||
    aluno.nome.length < 5
  ) {
    return { message: "Tamanho dos dados Inválidos", httpStatus: 400 };
  }
  return await AtualizarAlunoPeloID(aluno);
}

export async function DeletarAluno(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return { message: "Tipo do ID inválido", httpStatus: 400 };
  }
  return await DeletarAlunoPeloID(id);
}
export async function AtribuirTurma(id: number, id_turma: number) {
  if (
    !id ||
    !id_turma ||
    !Number.isInteger(id) ||
    !Number.isInteger(id_turma) ||
    id <= 0 ||
    id_turma <= 0
  ) {
    return { message: "IDs de tipo inválido", httpStatus: 400 };
  }
  return AtribuirTurmaPeloID(id, id_turma);
}