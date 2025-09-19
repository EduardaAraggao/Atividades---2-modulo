// renomeei pra Cliente2 pra não dar conflito com o outro arquivo
var Cliente2 = /** @class */ (function () {
    function Cliente2(nome, cpf, senha) {
        this.nome = nome;
        this.cpf = cpf;
        this.senha = senha;
    }
    Cliente2.prototype.validarSenha = function (s) {
        return s === this.senha;
    };
    return Cliente2;
}());
var Veiculo = /** @class */ (function () {
    function Veiculo(marca, modelo, ano, placa) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.placa = placa;
    }
    Veiculo.prototype.exibirDados = function () {
        console.log("Marca: ".concat(this.marca, ", Modelo: ").concat(this.modelo, ", Ano: ").concat(this.ano, ", Placa: ").concat(this.placa));
    };
    return Veiculo;
}());
var cliente = new Cliente2("Maria", "123.456.789-00", "senha123");
console.log(cliente.validarSenha("senha123")); // true
var carro = new Veiculo("Fiat", "Uno", 2015, "ABC-1234");
carro.exibirDados();
