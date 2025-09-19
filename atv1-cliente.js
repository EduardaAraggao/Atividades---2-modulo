// Definindo a classe Cliente com atributos nome e cpf
var Cliente = /** @class */ (function () {
    // O constructor é chamado automaticamente quando usamos "new" para criar um novo objeto
    function Cliente(nome, cpf) {
        // O "this" se refere ao objeto atual que está sendo criado
        this.nome = nome;
        this.cpf = cpf;
    }
    // Método que imprime uma saudação personalizada
    Cliente.prototype.saudar = function () {
        console.log("Ol\u00E1, ".concat(this.nome, "! Seu CPF \u00E9 ").concat(this.cpf, "."));
    };
    return Cliente;
}());
// Criando duas instâncias da classe Cliente usando "new"
//"new" cria um novo objeto da classe Cliente e chama automaticamente o constructor
var cliente1 = new Cliente("Ana", "123.456.789-00");
var cliente2 = new Cliente("Bruno", "987.654.321-00");
// Chamando o método saudar() 
cliente1.saudar();
cliente2.saudar();
