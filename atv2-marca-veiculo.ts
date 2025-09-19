// renomeei pra Cliente2 pra não dar conflito com o outro arquivo
class Cliente2 {
    public nome: string;
    readonly cpf: string;
    private senha: string;

    constructor(nome: string, cpf: string, senha: string) {
        this.nome = nome;
        this.cpf = cpf;
        this.senha = senha;
    }

    validarSenha(s: string): boolean {
        return s === this.senha;
    }
}

class Veiculo {
    public marca: string;
    public modelo: string;
    public ano: number;
    private placa: string;

    constructor(marca: string, modelo: string, ano: number, placa: string) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.placa = placa;
    }

    exibirDados(): void {
        console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}, Ano: ${this.ano}, Placa: ${this.placa}`);
    }
}

const cliente = new Cliente2("Maria", "123.456.789-00", "senha123");
console.log(cliente.validarSenha("senha123")); // true

const carro = new Veiculo("Fiat", "Uno", 2015, "ABC-1234");
carro.exibirDados();
