import express from "express";
import { somenteDiretor } from "../middlewares/AuthCheck.js";
import {
    CriarFrequenciaController,
    ListarFrequencias,
    ListarFrequenciaPeloID,
    ListarFrequenciasPeloAluno,
    AtualizarFrequenciaController,
    DeletarFrequenciaController
} from "../controllers/FrequenciaController.js";

const router = express.Router();

router.post("/", CriarFrequenciaController);
router.get("/", somenteDiretor, ListarFrequencias);
router.get("/aluno/:alunoId", ListarFrequenciasPeloAluno);
router.get("/:id", ListarFrequenciaPeloID);
router.put("/:id", AtualizarFrequenciaController);
router.delete("/:id", somenteDiretor, DeletarFrequenciaController);

export default router;