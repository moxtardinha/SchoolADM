import express from "express";

import {
    CriarDiretorController,
    ListarDiretores,
    ListarDiretorPeloID,
    AtualizarDiretorController,
    MudarSenhaDiretorController,
    DeletarDiretorController
} from "../controllers/DiretorController.js";
import { autenticar } from "../middlewares/AuthCheck.js";

const router = express.Router();

router.post("/", CriarDiretorController);
router.get("/", ListarDiretores);
router.get("/:id", autenticar,ListarDiretorPeloID);
router.put("/:id", AtualizarDiretorController);
router.patch("/:id/senha", MudarSenhaDiretorController);
router.delete("/:id", DeletarDiretorController);

export default router;