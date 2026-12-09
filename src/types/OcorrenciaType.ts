export interface CriarOcorrencia {
    alunoId: number;
    turmaId: number;
    professorId: number;
    titulo: string;
    descricao: string;
    tipo: "DISCIPLINAR" | "PEDAGOGICA" | "POSITIVA" | "OUTRA";
}

export interface Ocorrencia {
    id: number;
    alunoId: number;
    turmaId: number;
    professorId: number;
    titulo: string;
    descricao: string;
    tipo: "DISCIPLINAR" | "PEDAGOGICA" | "POSITIVA" | "OUTRA";
    dataOcorrencia: Date;
}