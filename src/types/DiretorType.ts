export interface CriarDiretor {
    nome: string;
    cpf: string;
    senha: string;
    telefone: string;
    email: string;
    endereco: {
        rua: string;
        bairro: string;
        cidade: string;
    };
}

export interface Diretor {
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
    cadastradoEm: Date;
}