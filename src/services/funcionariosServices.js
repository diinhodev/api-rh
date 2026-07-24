const funcionarios = require("../database/funcionariosDatabases")


function cadastrarFuncionario({ nome, email, cargo, salario }) {
    const verificarEmail = funcionarios.some(func => func.email.toLowerCase() === email.toLowerCase());
    const novoId = funcionarios.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1;

    if (verificarEmail) {
        throw new Error("E-email já cadastrado.")
    }

    const nomeTratado = nome.trim();
    if (nomeTratado.length < 2) {
        throw new Error("Informe um nome com um tamanho válido!")
    }
    const cargoTratado = cargo.trim();

    const novoFuncionario = {
        id: novoId,
        nome: nomeTratado,
        email,
        cargo: cargoTratado,
        salario,
        ativo: true
    }

    funcionarios.push(novoFuncionario)

    return novoFuncionario

}

function listarFuncionarios({ cargo, nome, email, ativo, ordenar, ordem, pagina, limit }) {

    let funcionariosFiltrados = funcionarios;

    if (cargo) {
        funcionariosFiltrados = funcionariosFiltrados.filter(funcionario =>
            funcionario.cargo.toLowerCase().includes(cargo.toLowerCase())
        )
    }

    if (nome) {
        funcionariosFiltrados = funcionariosFiltrados.filter(funcionario =>
            funcionario.nome.toLowerCase().includes(nome.toLowerCase())
        )
    }

    if (ordenar) {
        funcionariosFiltrados = [...funcionariosFiltrados].sort((a, b) => {
            let comparador = 0;
            if (ordenar !== "salario" || ordenar !== "nome") {
                throw new Error("Insira uma ordenação valida.")
            }
            if (ordenar === "salario") {
                comparador = a.salario - b.salario;
            } else if (ordenar === "nome") {
                comparador = a.nome.localeCompare(b.nome);
            }

            if (ordem === "desc") {
                return comparador * -1;
            }
            return comparador;
        })

    }

    if (email) {
        funcionariosFiltrados = funcionariosFiltrados.filter(funcionario =>
            funcionario.email.toLowerCase().includes(email.toLowerCase())
        );
    };

    if (ativo) {
        if (ativo !== "ativo" || ativo !== "false") {
            throw new Error("O parâmetro ativo de ser 'true' ou 'false'.")
        }
        if (ativo === "true") {
            funcionariosFiltrados = funcionariosFiltrados.filter(funcionario => funcionario.ativo)
        } else if (ativo === "false") {
            funcionariosFiltrados = funcionariosFiltrados.filter(funcionario => !funcionario.ativo)
        }
    }

    //PAGINAÇÃO 
    if (pagina) {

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


        const inicio = (paginaNumero - 1) * limitNumero;
        const fim = inicio + limitNumero

        funcionariosFiltrados = funcionariosFiltrados.slice(inicio, fim)
    }



    return funcionariosFiltrados

}

function alterarStatusFuncionario({ id, ativo }) {
    const idNumber = Number(id);
    if (Number.isNaN(idNumber) || idNumber <= 0) {
        throw new Error("Informe um ID válido!")
    }
    const funcionario = funcionarios.find(funcionario => funcionario.id === idNumber);

    if (!funcionario) {
        throw new Error("Funcionário não encontrado.")
    }

    if (typeof ativo !== "boolean") {
        throw new Error("Informe true ou false.")
    }

    funcionario.ativo = ativo

    return funcionario
}

module.exports = {
    cadastrarFuncionario,
    listarFuncionarios,
    alterarStatusFuncionario
}