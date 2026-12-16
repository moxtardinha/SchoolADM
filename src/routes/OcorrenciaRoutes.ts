import express from "express";
import { somenteDiretor } from "../middlewares/AuthCheck.js";
import {
    CriarOcorrenciaController,
    ListarOcorrencias,
    ListarOcorrenciaPeloID,
    ListarOcorrenciasPeloAluno,
    AtualizarOcorrenciaController,
    DeletarOcorrenciaController
} from "../controllers/OcorrenciaController.js";

const router = express.Router();

router.post("/", CriarOcorrenciaController);
router.get("/", somenteDiretor, ListarOcorrencias);
router.get("/aluno/:alunoId", ListarOcorrenciasPeloAluno);
router.get("/:id", ListarOcorrenciaPeloID);
router.put("/:id", AtualizarOcorrenciaController);
router.delete("/:id", somenteDiretor, DeletarOcorrenciaController);

export default router;