import 'dotenv/config';
import express from 'express';
import morgan from 'morgan'
import AlunosRoutes from "./routes/AlunoRoutes.js"
const PORT = process.env.PORT;
const app = express(); 

app.use(morgan("dev"));
app.use(express.json());
app.use("/alunos", AlunosRoutes)

app.listen(PORT, () => {
    console.log(`SERVIDOR RODANDO NA PORTA: ${PORT}`);
})



