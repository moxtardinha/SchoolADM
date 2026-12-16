import express from "express";
import {
    VincularProfessorTurmaController,
    ListarProfessoresTurmas,
    ListarProfessoresPelaTurma,
    ListarTurmasPeloProfessor,
    DesvincularProfessorTurmaController
} from "../controllers/ProfessorTurmaController.js";

const router = express.Router();

router.post("/", VincularProfessorTurmaController);
router.get("/", ListarProfessoresTurmas);
router.get("/turma/:turmaId", ListarProfessoresPelaTurma);
router.get("/professor/:professorId", ListarTurmasPeloProfessor);
router.delete("/:professorId/:turmaId", DesvincularProfessorTurmaController);

export default router;