
import "dotenv/config";
import argon2 from "argon2";
import validator from "validator";
import { cpf } from "cpf-cnpj-validator";
import type { RowDataPacket } from "mysql2";
import db from "../db/database.js";

async function main(): Promise<void> {
    try {
        const nome = process.env.SEED_NOME?.trim();
        const cpfDiretor = process.env.SEED_CPF?.replace(/\D/g, "");
        const telefone = process.env.SEED_TELEFONE?.replace(/\D/g, "");
        const email = process.env.SEED_EMAIL?.trim().toLowerCase();
        const senha = process.env.SEED_SENHA;

        if (!nome || !cpfDiretor || !telefone || !email || !senha) {
            throw new Error(
                "Defina SEED_NOME, SEED_CPF, SEED_TELEFONE, SEED_EMAIL e SEED_SENHA no .env"
            );
        }

        if (nome.length < 5) {
            throw new Error("SEED_NOME deve ter pelo menos 5 caracteres");
        }

        if (cpfDiretor.length !== 11 || !cpf.isValid(cpfDiretor)) {
            throw new Error("SEED_CPF inválido");
        }

        if (
            telefone.length !== 11 ||
            !validator.isMobilePhone(telefone, "pt-BR")
        ) {
            throw new Error("SEED_TELEFONE inválido");
        }

        if (!validator.isEmail(email)) {
            throw new Error("SEED_EMAIL inválido");
        }

        if (senha.length < 8) {
            throw new Error("SEED_SENHA deve ter pelo menos 8 caracteres");
        }

        const [ativos] = await db.execute<RowDataPacket[]>(
            "SELECT id FROM diretores WHERE ativo = TRUE LIMIT 1"
        );

        if (ativos.length > 0) {
            throw new Error("Já existe um diretor ativo, seed cancelado");
        }

        const [existente] = await db.execute<RowDataPacket[]>(
            "SELECT id FROM diretores WHERE cpf = ? OR email = ? LIMIT 1",
            [cpfDiretor, email]
        );

        if (existente.length > 0) {
            throw new Error("CPF ou e-mail já cadastrado");
        }

        const senhaHash = await argon2.hash(senha);

        await db.execute(
            `INSERT INTO diretores
            (nome, cpf, telefone, email, senha, rua, bairro, cidade, ativo)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, TRUE)`,
            [
                nome,
                cpfDiretor,
                telefone,
                email,
                senhaHash,
                "-",
                "-",
                "-"
            ]
        );

        console.log("Diretor inicial criado com sucesso");

    } finally {
        await db.end();
    }
}

main().catch((error: unknown) => {
    console.error(
        error instanceof Error ? error.message : "Erro desconhecido no seed"
    );

    process.exitCode = 1;
});
