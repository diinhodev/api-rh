const pool = require("../config/database");
const crypto = require("crypto");

async function cadastrarFuncionario({ nome, email, cargo, salario }) {
    const id = crypto.randomUUID();

    await pool.query(
        `
        INSERT INTO funcionarios
        (id, nome, email, cargo, salario)
        VALUES ($1, $2, $3, $4, $5)
        `,
        [id, nome, email, cargo, salario]
    );

    return {
        id,
        nome,
        email,
        cargo,
        salario,
        ativo: true
    };
}


// function cadastrarFuncionario({ nome, email, cargo, salario }) {
//     const verificarEmail = funcionarios.some(func => func.email.toLowerCase() === email.toLowerCase());
//     const novoId = funcionarios.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1;

//     if (verificarEmail) {
//         throw new Error("E-email já cadastrado.")
//     }

//     const nomeTratado = nome.trim();
//     if (nomeTratado.length < 2) {
//         throw new Error("Informe um nome com um tamanho válido!")
//     }
//     const cargoTratado = cargo.trim();

//     const novoFuncionario = {
//         id: novoId,
//         nome: nomeTratado,
//         email,
//         cargo: cargoTratado,
//         salario,
//         ativo: true
//     }

//     funcionarios.push(novoFuncionario)

//     return novoFuncionario

// }

async function listarFuncionarios({ cargo, nome, email, ativo, ordenar, ordem, pagina, limit}) {
    let query = "SELECT * FROM funcionarios"
    let valores =[];
    let filtros = [];
    
    if(cargo){
        valores.push(cargo)

        filtros.push(`cargo = $${valores.length}`)
    }
    if(nome){
        valores.push(`%${nome}%`)

        filtros.push(`nome ILIKE $${valores.length}`)
    } 
    
    if(email){
        valores.push(email)

        filtros.push(`email = $${valores.length}`)
    }
    if(ativo !== undefined && ativo !== null && ativo !== ""){
        const ativoStr = String(ativo)

        if(ativoStr !== "true" && ativoStr !== "false"){
            throw new Error("Informe true ou false")
        }

        const tipoBoolean = ativo === "true"

        valores.push(tipoBoolean)

        filtros.push(`ativo = $${valores.length}`)
    }

    if(filtros.length > 0){
        query += ` WHERE ${filtros.join(" AND ")}`
    }
     
    if (ordenar) {
    // 1. Valide a direção para aceitar apenas ASC ou DESC (padrão é ASC)
    const direcao = ordem && ordem.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    // 2. Valide o nome da coluna contra uma lista de colunas permitidas (Whitelist)
    const colunasPermitidas = ['id', 'nome', 'salario']; 
    
    if (colunasPermitidas.includes(ordenar)) {
        // Como o valor foi validado, é seguro interpolar diretamente na string
        query += ` ORDER BY ${ordenar} ${direcao}`;
    } else {
        // Opcional: define uma ordenação padrão caso enviem uma coluna inválida
        query += ` ORDER BY id ASC`; 
    }
}  
    
        //Converter a requisição em Number caso não seja passado nenhum valor considera o valor pré definido  
        const paginaNumero = pagina ? Number(pagina) : 1
        const limitNumero = limit ? Number(limit) : 10

        //VERIFICO SE REALMENTE O VALOR PASSADO É NUMERO COM O isNaN
        if (Number.isNaN(pagina) || Number.isNaN(limit)) {
            throw new Error("Página e limite deve ser números.")
        }

        //VERIFICO SE O VALOR INFORMADO É MENOR QUE 0 CASO SEJA LANÇO UM ERROR
        if (paginaNumero <= 0 || limitNumero <= 0) {
            throw new Error("Página e Limite deve ser maior que zero.")
        }

        const offsetNumero = (paginaNumero - 1) * limitNumero;
        valores.push(limitNumero)
        query += ` LIMIT $${valores.length} `

        valores.push(offsetNumero)
        query += ` OFFSET $${valores.length}`
   
    
     
    const resultado = await pool.query(query, valores)

    return resultado.rows;
}

async function alterarStatusFuncionario({id, ativo}){
    let query = `UPDATE funcionarios`
    let valores = [];

    
    //Verifico se a entrada é diferente do permitido que no caso true ou false
    if(ativo !== "true" && ativo !== "false"){
        throw new Error("Informe true ou false para alterar status.")
    }
    
    //Converto a entrada para tipo boolean
    const tipoBoolean = ativo === "true"
    valores.push(tipoBoolean)
    valores.push(id)

    query += ` SET ativo = $1 WHERE id = $2`

    const resultado = await pool.query(query, valores)

    if(resultado.rowCount === 0){
        throw new Error("Funcionário não encontrado.")
    }

    return {
        id,
        ativo : tipoBoolean
    }

}

// function alterarStatusFuncionario({ id, ativo }) {
//     const idNumber = Number(id);
//     if (Number.isNaN(idNumber) || idNumber <= 0) {
//         throw new Error("Informe um ID válido!")
//     }
//     const funcionario = funcionarios.find(funcionario => funcionario.id === idNumber);

//     if (!funcionario) {
//         throw new Error("Funcionário não encontrado.")
//     }

//     if (typeof ativo !== "boolean") {
//         throw new Error("Informe true ou false.")
//     }

//     funcionario.ativo = ativo

//     return funcionario
// }

module.exports = {
    cadastrarFuncionario,
    listarFuncionarios,
    alterarStatusFuncionario
}