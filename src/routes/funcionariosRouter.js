const express = require("express");

const router = express.Router();
const funcionarioController = require("../controller/funcionarioController");
const validarFuncionario = require("../middleware/validarFuncionarios");
const validarIdMiddleware = require("../middleware/validarIdMiddleware");


//Cadastrar Funcionário
router.post("/",validarFuncionario,  funcionarioController.cadastrarFuncionario)

//Listar todos os usuários
router.get("/", funcionarioController.listarFuncionarios) 

//Atualizar o Status du usuário ativo ou ativo 
router.patch("/:id", validarIdMiddleware, funcionarioController.alterarStatusFuncionario)



module.exports = router;