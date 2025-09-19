var Funcionario = /** @class */ (function () {
    function Funcionario(nome, salario, id) {
        this.nome = nome;
        this.salario = salario;
        this.id = id; // readonly: só dá pra definir aqui no constructor
    }
    // aumenta o salário do funcionário
    Funcionario.prototype.aumentarSalario = function (valor) {
        // uso o this pra pegar o salario desse funcionário e somar
        this.salario += valor;
    };
    // mostra o nome e o salário atual
    Funcionario.prototype.exibirFuncionario = function () {
        // mesmo sendo private, dá pra acessar aqui de dentro da classe
        console.log("Nome: ".concat(this.nome, " - Sal\u00E1rio: R$ ").concat(this.salario));
    };
    return Funcionario;
}());
// criando um funcionário
var f1 = new Funcionario("Ana", 3000, 1);
// mostrando os dados antes do aumento
f1.exibirFuncionario();
// aumentando o salário
f1.aumentarSalario(500);
// mostrando os dados depois do aumento
f1.exibirFuncionario();
