import express from "express";

import {
    CriarAluno,
    DeletarAlunoController,
    AtualizarAlunoController,
    ListarAlunos,
    ListarAlunoPeloID,
    AtribuirTurmaController
} from "../controllers/AlunosController.js";

const router = express.Router();

router.post("/", CriarAluno);
router.get("/", ListarAlunos);
router.get("/:id", ListarAlunoPeloID);
router.put("/:id", AtualizarAlunoController);
router.delete("/:id", DeletarAlunoController);
router.patch("/turma", AtribuirTurmaController); //Usa query ?id=1&idTurma=2


export default router;