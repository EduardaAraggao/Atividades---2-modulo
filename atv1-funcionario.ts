 class Funcionario {
    public nome: string;       // todo mundo pode acessar
    private salario: number;   // só pode ser acessado dentro da classe
    readonly id: number;       // não pode ser mudado depois de criado

    constructor(nome: string, salario: number, id: number) {
        this.nome = nome;
        this.salario = salario;
        this.id = id; // readonly: só dá pra definir aqui no constructor
    }

    // aumenta o salário do funcionário
    aumentarSalario(valor: number): void {
        // uso o this pra pegar o salario desse funcionário e somar
        this.salario += valor;
    }

    // mostra o nome e o salário atual
    exibirFuncionario(): void {
        // mesmo sendo private, dá pra acessar aqui de dentro da classe
        console.log(`Nome: ${this.nome} - Salário: R$ ${this.salario}`);
    }
}

// criando um funcionário
const f1 = new Funcionario("Ana", 3000, 1);

// mostrando os dados antes do aumento
f1.exibirFuncionario();

// aumentando o salário
f1.aumentarSalario(500);

// mostrando os dados depois do aumento
f1.exibirFuncionario();
