const validarEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};


function validarFuncionario(req, res, next){
    const {nome, email, cargo, salario} = req.body;

    if(!nome){
        return res.status(400).json({
            erro : "Nome Obrigatório."
        })  
    }
    if(typeof nome !== "string"){
        return res.status(400).json({
            erro : "Informe um nome válido."
        })
    }
    

    if(!email){
        return res.status(400).json({erro : "E-mail Obrigatório."})
        
    }
     
    if(!validarEmail(email)){
        return res.status(400).json({erro : "Informe um e-mail válido."})
    }

    if(!cargo){
        return res.status(400).json({erro: "Cargo Obrigatório."})
    }
    if(typeof cargo !== "string"){
        return res.status(400).json({erro : "Informe um cargo válido."})
    }

    if(salario == null){
        return res.status(400).json({erro : "Salário."})
    }
    if(typeof salario !== "number"){
        return res.status(400).json({erro: "Informe um salário válido."})
    }
    if(salario <= 0){
        return res.status(400).json({erro: "Salário não pode ser menor ou iguala zero."})
    }

    next();
}

module.exports = validarFuncionario;