const funcionarioServices = require("../services/funcionariosServices")

function cadastrarFuncionario(req, res){
    try{
        const funcionario = funcionarioServices.cadastrarFuncionario(req.body);
        return res.status(201).json({
            message : "Fucionário cadastrado com sucesso.",
            funcionario
        })
    } catch(erro){
        return res.status(400).json({
            erro: erro.message
        })
    }
}


function listarFuncionarios(req, res){
    try{
        const {cargo, nome, email, ativo, ordenar, ordem, pagina, limit} = req.query;

        const funcionarios = funcionarioServices.listarFuncionarios({cargo, nome, email, ativo, ordenar, ordem, pagina, limit})

        return res.status(200).json({
            message : "Funcionários localizados com sucesso.",
            funcionarios
        })
    }catch(erro){
        return res.status(404).json({
            erro : erro.message
        })
    }

}

function alterarStatusFuncionario(req, res){
    try {
        
        funcionarioServices.alterarStatusFuncionario(req.params)
        
        return res.status(200).json({
            message : "Usuário inativado com sucesso."
        })
    } catch (error) {
        return res.status(404).json({
            erro : error.message
        })
    } 
}


module.exports = {
    cadastrarFuncionario,
    listarFuncionarios,
    alterarStatusFuncionario
};