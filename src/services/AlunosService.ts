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
} from "../repositories/AlunoRepositorie.js";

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
    throw new Error("Tipos de dados inválidos");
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
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
  }
  if (!cpf.isValid(aluno.cpf)) {
    throw new Error("CPF Em formato inválido");
  }
  if (
    !validator.isEmail(aluno.email) ||
    !validator.isMobilePhone(aluno.telefone, "pt-BR")
  ) {
    throw new Error(
      "Email ou telefone em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
    );
  }
  if (
    isNaN(aluno.dataNascimento.getTime()) ||
    aluno.dataNascimento.getTime() > Date.now()
  ) {
    throw new Error("Data de nascimento inválida");
  }
  if (
    aluno.cpf.length !== 11 ||
    aluno.telefone.length !== 11 ||
    aluno.nome.length < 5
  ) {
    throw new Error("Tamanho dos dados Inválidos");
  }
  return await CriarAlunoRepositorie(aluno);
}

export async function VerTodosAlunos() {
  return await MostrarAlunos();
}

export async function VerAlunoPeloID(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido!");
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
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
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
    throw new Error("Tipos de dados inválidos");
  }
  if (!cpf.isValid(aluno.cpf)) {
    throw new Error("CPF Em formato inválido");
  }
  if (
    !validator.isEmail(aluno.email) ||
    !validator.isMobilePhone(aluno.telefone, "pt-BR")
  ) {
    throw new Error(
      "Email ou telefone em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
    );
  }
  if (
    isNaN(aluno.dataNascimento.getTime()) ||
    aluno.dataNascimento.getTime() > Date.now()
  ) {
    throw new Error("Data de nascimento inválida");
  }
  if (!Number.isInteger(aluno.id) || aluno.id <= 0) {
    throw new Error("Tipo do ID inválido")
  }
  if (
    aluno.cpf.length !== 11 ||
    aluno.telefone.length !== 11 ||
    aluno.nome.length < 5
  ) {
    throw new Error("Tamanho dos dados Inválidos");
  }
  return await AtualizarAlunoPeloID(aluno);
}

export async function DeletarAluno(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido");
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
    throw new Error("IDs de tipo inválido");
  }
  return AtribuirTurmaPeloID(id, id_turma);
}
