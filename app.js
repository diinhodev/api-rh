const express = require("express")
const funcionarioRouter = require("./src/routes/funcionariosRouter")
const app = express();

app.use(express.json());
const PORT = 3000;
app.use("/funcionarios", funcionarioRouter)


app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta ${PORT}`);
})
