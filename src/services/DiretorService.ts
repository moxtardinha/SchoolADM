import type { Diretor, CriarDiretor } from "../types/DiretorType.js";
import argon2 from "argon2";
import validator from "validator";
import { cpf } from "cpf-cnpj-validator";
import {
  AtualizarDiretorPeloID,
  AtualizarSenhaDiretorPeloID,
  CriarDiretorRepositorie,
  DeletarDiretorPeloID,
  MostrarDiretores,
  MostrarDiretorPeloID,
} from "../repositories/DiretorRepositorie.js";

export async function CriarDiretorService(diretor: CriarDiretor) {
  if (
    typeof diretor.nome !== "string" ||
    typeof diretor.cpf !== "string" ||
    typeof diretor.telefone !== "string" ||
    typeof diretor.email !== "string" ||
    typeof diretor.senha !== "string" ||
    typeof diretor.endereco !== "object" ||
    diretor.endereco === null ||
    typeof diretor.endereco.rua !== "string" ||
    typeof diretor.endereco.bairro !== "string" ||
    typeof diretor.endereco.cidade !== "string"
  ) {
    throw new Error("Tipos de dados inválidos");
  }
  if (
    !diretor.nome ||
    !diretor.cpf ||
    !diretor.email ||
    !diretor.endereco ||
    !diretor.telefone ||
    !diretor.senha ||
    !diretor.endereco.rua ||
    !diretor.endereco.bairro ||
    !diretor.endereco.cidade
  ) {
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
  }
  if (!cpf.isValid(diretor.cpf)) {
    throw new Error("CPF Em formato inválido");
  }
  if (
    !validator.isEmail(diretor.email) ||
    !validator.isMobilePhone(diretor.telefone, "pt-BR")
  ) {
    throw new Error(
      "Email ou senha em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
    );
  }
  if (
    diretor.cpf.length !== 11 ||
    diretor.telefone.length !== 11 ||
    diretor.nome.length < 5 ||
    diretor.senha.length < 5
  ) {
    throw new Error("Tamanho dos dados Inválidos");
  }
  const senhahash = await argon2.hash(diretor.senha);
  diretor.senha = senhahash;
  return await CriarDiretorRepositorie(diretor);
}

export async function VerTodosDiretores() {
  return await MostrarDiretores();
}

export async function VerDiretorPeloID(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido!");
  }
  return await MostrarDiretorPeloID(id);
}

export async function AtualizarDiretor(diretor: Diretor) {
  if (
    !diretor.id ||
    !diretor.nome ||
    !diretor.cpf ||
    !diretor.email ||
    !diretor.endereco ||
    !diretor.telefone ||
    !diretor.endereco.rua ||
    !diretor.endereco.bairro ||
    !diretor.endereco.cidade
  ) {
    throw new Error("Preencha todos os campos para poder inserir no Banco!");
  }
  if (
    typeof diretor.id !== "number" ||
    typeof diretor.nome !== "string" ||
    typeof diretor.cpf !== "string" ||
    typeof diretor.telefone !== "string" ||
    typeof diretor.email !== "string" ||
    typeof diretor.endereco !== "object" ||
    diretor.endereco === null ||
    typeof diretor.endereco.rua !== "string" ||
    typeof diretor.endereco.bairro !== "string" ||
    typeof diretor.endereco.cidade !== "string"
  ) {
    throw new Error("Tipos de dados inválidos");
  }
  if (!Number.isInteger(diretor.id) || diretor.id <= 0) {
    throw new Error("ID em formato inválido")
  }
  if (!cpf.isValid(diretor.cpf)) {
    throw new Error("CPF Em formato inválido");
  }
  if (
    !validator.isEmail(diretor.email) ||
    !validator.isMobilePhone(diretor.telefone, "pt-BR")
  ) {
    throw new Error(
      "Email ou senha em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
    );
  }
  if (
    diretor.cpf.length !== 11 ||
    diretor.telefone.length !== 11 ||
    diretor.nome.length < 5
  ) {
    throw new Error("Tamanho dos dados Inválidos");
  }
  return await AtualizarDiretorPeloID(diretor);
}

export async function MudarSenhaDiretorPeloID(id: number, senha: string) {
  if (!Number.isInteger(id) || !senha || id <= 0 || typeof senha !== "string") {
    throw new Error("ID ou Senha em tipos inválidos!");
  }
  if (senha.length < 5) {
    throw new Error("Senha com menos de 5 caracteres não suportada");
  }
  const novasenha = await argon2.hash(senha);
  return await AtualizarSenhaDiretorPeloID(id, novasenha);
}

export async function DeletarDiretorService(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Tipo do ID inválido");
  }
  return await DeletarDiretorPeloID(id);
}