 class Funcionario {
  public nome: string;      
  private salario: number; 

  constructor(nome: string, salario: number) {
    this.nome = nome;
    this.setSalario(salario); // usa o setter para validar
  }

  // Getter
  public getSalario(): number {
    return this.salario;
  }

  // Setter com validação
  public setSalario(valor: number): void {
    if (valor >= 1518) {
      this.salario = valor;
    } else {
      console.log("❌ Salário não pode ser menor que R$ 1.518,00 (salário mínimo).");
      this.salario = 1518; // define o mínimo caso o valor seja inválido
    }
  }

  // Método para exibir os dados
  public exibirDados(): void {
    console.log(`👤 Funcionário: ${this.nome}`);
    console.log(`💰 Salário: R$ ${this.salario.toFixed(2)}`);
  }
}

// --- Testando ---
const f1 = new Funcionario("Ana", 2000);
f1.exibirDados();

const f2 = new Funcionario("Carlos", 1000); // valor menor que o mínimo
f2.exibirDados();

f2.setSalario(1800); // agora define corretamente
f2.exibirDados();
class Funcionario {
  public nome: string;        // atributo público
  private salario: number;    // atributo privado

  constructor(nome: string, salario: number) {
    this.nome = nome;
    this.setSalario(salario); // usa o setter para validar
  }

  // Getter
  public getSalario(): number {
    return this.salario;
  }

  // Setter com validação
  public setSalario(valor: number): void {
    if (valor >= 1518) {
      this.salario = valor;
    } else {
      console.log("Salário não pode ser menor que R$ 1.518,00.");
    }
  }

  // Método para exibir os dados
  public exibirDados(): void {
    console.log(`Nome: ${this.nome}, Salário: R$ ${this.salario}`);
  }
}

// Exemplo de uso
const f1 = new Funcionario("Maria", 2000);
f1.exibirDados();

f1.setSalario(1000); // rejeita
f1.setSalario(1800); // aceita
f1.exibirDados();
