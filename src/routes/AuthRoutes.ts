import express from "express";
import { rateLimit } from "express-rate-limit";
import { autenticar, somenteDiretor } from "../middlewares/AuthCheck.js";
import {
    LogarDiretorController,
    LogarProfessorController,
    DeslogarController,
    AtivarDiretorController,
    AtivarProfessorController,
    InativarDiretorController,
    InativarProfessorController,
    ListarDiretoresPendentesController,
    ListarProfessoresPendentesController
} from "../controllers/AuthController.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 1000 * 60 * 15,
  limit: 10,
  skipSuccessfulRequests: true,
  legacyHeaders: false,
  standardHeaders: "draft-8",
});

router.post("/login/diretor", loginLimiter, LogarDiretorController);
router.post("/login/professor", loginLimiter, LogarProfessorController);
router.post("/logout", DeslogarController);

router.get("/pendentes/diretores", autenticar, somenteDiretor, ListarDiretoresPendentesController);
router.get("/pendentes/professores", autenticar, somenteDiretor, ListarProfessoresPendentesController);

router.patch("/diretores/ativar", autenticar, somenteDiretor, AtivarDiretorController);
router.patch("/diretores/inativar", autenticar, somenteDiretor, InativarDiretorController);
router.patch("/professores/ativar", autenticar, somenteDiretor, AtivarProfessorController);
router.patch("/professores/inativar", autenticar, somenteDiretor, InativarProfessorController);

export default router;