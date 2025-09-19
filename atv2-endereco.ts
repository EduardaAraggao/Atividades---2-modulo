
// 1. Classe Endereco

class Endereco {
    rua: string;
    numero: number;
    cidade: string;

    // esse método é chamado quando a gente cria um novo Endereco
    constructor(rua: string, numero: number, cidade: string) {
        // o "this" serve pra acessar os dados desse objeto que tá sendo criado
        this.rua = rua;
        this.numero = numero;
        this.cidade = cidade;
    }

    // esse método junta os dados do endereço em um texto só
    formatar(): string {
        // uso o "this" pra pegar os valores que estão salvos aqui dentro do objeto
        return `${this.rua}, Nº ${this.numero} - ${this.cidade}`;
    }
}

// criando dois endereços usando "new" (new cria um objeto novo da classe)
const endereco1 = new Endereco("Rua das Flores", 123, "Recife");
const endereco2 = new Endereco("Av. Brasil", 456, "Olinda");

// mostrando o resultado do método formatar no console
console.log(endereco1.formatar());
console.log(endereco2.formatar());



