 // Definindo a classe Cliente com atributos nome e cpf
class Cliente {
    nome: string;
    cpf: string;

    // O constructor é chamado automaticamente quando usamos "new" para criar um novo objeto
    constructor(nome: string, cpf: string) {
        // O "this" se refere ao objeto atual que está sendo criado
        this.nome = nome;  
        this.cpf = cpf;
    }

    // Método que imprime uma saudação personalizada
    saudar(): void {
        console.log(`Olá, ${this.nome}! Seu CPF é ${this.cpf}.`);
    }
}

// Criando duas instâncias da classe Cliente usando "new"
//"new" cria um novo objeto da classe Cliente e chama automaticamente o constructor
const cliente1 = new Cliente("Ana", "123.456.789-00");
const cliente2 = new Cliente("Bruno", "987.654.321-00");

// Chamando o método saudar() 
cliente1.saudar();
cliente2.saudar();
