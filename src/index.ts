import 'dotenv/config';
import express from 'express';
import morgan from 'morgan'
const PORT = process.env.PORT;
const app = express();

app.use(morgan("dev"));
app.use(express.json());


app.listen(PORT, () => {
    console.log(`SERVIDOR RODANDO NA PORTA: ${PORT}`);
})



