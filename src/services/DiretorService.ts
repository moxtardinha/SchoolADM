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
} from "../repositories/DiretorRepository.js";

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
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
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
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
  }
  if (!cpf.isValid(diretor.cpf)) {
    return { message: "CPF Em formato inválido", httpStatus: 400 };
  }
  if (
    !validator.isEmail(diretor.email) ||
    !validator.isMobilePhone(diretor.telefone, "pt-BR")
  ) {
    return {
      message: "Email ou senha em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
      httpStatus: 400,
    };
  }
  if (
    diretor.cpf.length !== 11 ||
    diretor.telefone.length !== 11 ||
    diretor.nome.length < 5 ||
    diretor.senha.length < 5
  ) {
    return { message: "Tamanho dos dados Inválidos", httpStatus: 400 };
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
    return { message: "Tipo do ID inválido!", httpStatus: 400 };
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
    return { message: "Preencha todos os campos para poder inserir no Banco!", httpStatus: 400 };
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
    return { message: "Tipos de dados inválidos", httpStatus: 400 };
  }
  if (!Number.isInteger(diretor.id) || diretor.id <= 0) {
    return { message: "ID em formato inválido", httpStatus: 400 };
  }
  if (!cpf.isValid(diretor.cpf)) {
    return { message: "CPF Em formato inválido", httpStatus: 400 };
  }
  if (
    !validator.isEmail(diretor.email) ||
    !validator.isMobilePhone(diretor.telefone, "pt-BR")
  ) {
    return {
      message: "Email ou senha em formatos inválidos, Telefone deve atender aos padrões brasileiros sem máscaras",
      httpStatus: 400,
    };
  }
  if (
    diretor.cpf.length !== 11 ||
    diretor.telefone.length !== 11 ||
    diretor.nome.length < 5
  ) {
    return { message: "Tamanho dos dados Inválidos", httpStatus: 400 };
  }
  return await AtualizarDiretorPeloID(diretor);
}

export async function MudarSenhaDiretorPeloID(id: number, senha: string) {
  if (!Number.isInteger(id) || !senha || id <= 0 || typeof senha !== "string") {
    return { message: "ID ou Senha em tipos inválidos!", httpStatus: 400 };
  }
  if (senha.length < 5) {
    return { message: "Senha com menos de 5 caracteres não suportada", httpStatus: 400 };
  }
  const novasenha = await argon2.hash(senha);
  return await AtualizarSenhaDiretorPeloID(id, novasenha);
}

export async function DeletarDiretorService(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return { message: "Tipo do ID inválido", httpStatus: 400 };
  }
  return await DeletarDiretorPeloID(id);
}