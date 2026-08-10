const funcionarioServices = require("../services/funcionariosServices")

async function cadastrarFuncionario(req, res){
    try{
        const funcionario = await funcionarioServices.cadastrarFuncionario(req.body);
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


async function listarFuncionarios(req, res){
    try{
        const {cargo, nome, email, ativo, ordenar, ordem, pagina, limit} = req.query;

        const funcionarios = await funcionarioServices.listarFuncionarios({cargo, nome, email, ativo, ordenar, ordem, pagina, limit})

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

async function alterarStatusFuncionario(req, res){
    try {
        const { id } = req.params
        const { ativo } = req.body
        const funcionarios = await funcionarioServices.alterarStatusFuncionario({id, ativo})
        
        const message = ativo === "true" || ativo === true
            ? "Usuário ativo com sucesso."
            : "Usuário inativado com sucesso."

        return res.status(200).json({
            message : "Usuário inativado com sucesso.",
            funcionarios
        })
    } catch (error) {
        const statusCode = error.message.includes("não encontrado") ? 404 : 400
        
        return res.status(statusCode).json({
            erro : error.message
        })
    } 
}


module.exports = {
    cadastrarFuncionario,
    listarFuncionarios,
    alterarStatusFuncionario
};