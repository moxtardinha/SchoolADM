import express from "express";
import {
    CriarProfessorController,
    ListarProfessores,
    ListarProfessorPeloID,
    AtualizarProfessorController,
    MudarSenhaProfessorController,
    DeletarProfessorController
} from "../controllers/ProfessorController.js";

const router = express.Router();

router.post("/", CriarProfessorController);
router.get("/", ListarProfessores);
router.get("/:id", ListarProfessorPeloID);
router.put("/:id", AtualizarProfessorController);
router.patch("/:id/senha", MudarSenhaProfessorController);
router.delete("/:id", DeletarProfessorController);

export default router;