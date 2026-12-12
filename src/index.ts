import "dotenv/config";
import express from "express";
import morgan from "morgan";
import AlunosRoutes from "./routes/AlunoRoutes.js";
import ProfessorRoutes from "./routes/ProfessorRoutes.js"
import { rateLimit } from "express-rate-limit";
import cors from "cors";
import helmet from "helmet";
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
});
app.use(morgan("dev"));
app.use(express.json({ limit: "10kb" }));
app.use(globalLimiter);
app.use(protections);
app.use(corsPolicy);
app.use("/alunos", AlunosRoutes);
app.use("/professores", ProfessorRoutes);
app.listen(PORT, () => {
  console.log(`SERVIDOR RODANDO NA PORTA: ${PORT}`);
});
