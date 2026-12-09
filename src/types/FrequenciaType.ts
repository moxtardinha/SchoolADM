export interface CriarFrequencia {
    alunoId: number;
    turmaId: number;
    dataAula: Date;
    status: "PRESENTE" | "FALTA" | "JUSTIFICADA";
}

export interface Frequencia {
    id: number;
    alunoId: number;
    turmaId: number;
    dataAula: Date;
    status: "PRESENTE" | "FALTA" | "JUSTIFICADA";
    registradoEm: Date;
}