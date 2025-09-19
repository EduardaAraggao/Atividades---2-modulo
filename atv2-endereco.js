// 1. Classe Endereco
var Endereco = /** @class */ (function () {
    // esse método é chamado quando a gente cria um novo Endereco
    function Endereco(rua, numero, cidade) {
        // o "this" serve pra acessar os dados desse objeto que tá sendo criado
        this.rua = rua;
        this.numero = numero;
        this.cidade = cidade;
    }
    // esse método junta os dados do endereço em um texto só
    Endereco.prototype.formatar = function () {
        // uso o "this" pra pegar os valores que estão salvos aqui dentro do objeto
        return "".concat(this.rua, ", N\u00BA ").concat(this.numero, " - ").concat(this.cidade);
    };
    return Endereco;
}());
// criando dois endereços usando "new" (new cria um objeto novo da classe)
var endereco1 = new Endereco("Rua das Flores", 123, "Recife");
var endereco2 = new Endereco("Av. Brasil", 456, "Olinda");
// mostrando o resultado do método formatar no console
console.log(endereco1.formatar());
console.log(endereco2.formatar());
