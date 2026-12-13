import type { RowDataPacket } from "mysql2";

export interface CriarProfessor {
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  senha: string;
  endereco: {
    rua: string;
    bairro: string;
    cidade: string;
  };
}
export interface Professor {
  id: number;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  endereco: {
    rua: string;
    bairro: string;
    cidade: string;
  };
  cadastradoem: Date;
}

export interface ProfessorLogin extends RowDataPacket{
  id: number;
  cpf: string;
  senha: string;
}