export interface CriarAluno {
    nome: string;
    cpf: string;
    telefone: string;
    email: string;
    dataNascimento: Date;
    endereco: {
        rua: string;
        bairro: string;
        cidade: string;
    };
}

export interface Aluno {
    id: number;
    nome: string;
    cpf: string;
    telefone: string;
    email: string;
    dataNascimento: Date;
    endereco: {
        rua: string;
        bairro: string;
        cidade: string;
    };
    cadastradoEm: Date;
}