import "dotenv/config";
import express from "express";
import morgan from "morgan";
import AlunosRoutes from "./routes/AlunoRoutes.js";
import ProfessoresRoutes from "./routes/ProfessorRoutes.js";
import DiretoresRoutes from "./routes/DiretorRoutes.js";
import AuthRoutes from './routes/AuthRoutes.js';
import { rateLimit } from "express-rate-limit";
import cookieparser from "cookie-parser";
import type { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { autenticar } from "./middlewares/AuthCheck.js";
const PORT = process.env.PORT || 5000;
const app = express();

const globalLimiter = rateLimit({
  windowMs: 1000 * 60 * 30,
  limit: 600,
  legacyHeaders: false,
  standardHeaders: "draft-8",
});
const protections = helmet({
  hidePoweredBy: true,
});
const corsPolicy = cors({
  origin: process.env.FRONTENDORIGIN || "http://localhost:3000",
  credentials: true
});
app.use(morgan("dev"));
app.use(cookieparser())
app.use(express.json({ limit: "15kb" }));
app.use(globalLimiter);
app.use(protections);
app.use(corsPolicy);
app.use("/auth", AuthRoutes)
app.use("/alunos", autenticar,AlunosRoutes);
app.use("/professores", autenticar,ProfessoresRoutes);
app.use("/diretores", autenticar,DiretoresRoutes);
app.use("/turmas", autenticar, )
app.use((req: Request, res: Response) => {
  return res.status(404).json({ message: "Rota não encontrada" });
});

app.listen(PORT, () => {
  console.log(`SERVIDOR RODANDO NA PORTA: ${PORT}`);
});
