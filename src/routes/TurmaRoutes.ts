import express from "express";
import { somenteDiretor } from "../middlewares/AuthCheck.js";
import {
    CriarTurmaController,
    ListarTurmas,
    ListarTurmaPeloID,
    AtualizarTurmaController,
    DeletarTurmaController
} from "../controllers/TurmaController.js";

const router = express.Router();

router.post("/", somenteDiretor, CriarTurmaController);
router.get("/", ListarTurmas);
router.get("/:id", ListarTurmaPeloID);
router.put("/:id", somenteDiretor, AtualizarTurmaController);
router.delete("/:id", somenteDiretor, DeletarTurmaController);

export default router;