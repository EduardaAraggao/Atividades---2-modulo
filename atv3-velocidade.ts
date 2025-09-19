 class Carro {
  private velocidade: number;

  constructor() {
    this.velocidade = 0; // começa parado
  }

  // Método para acelerar (limite 200 km/h)
  public acelerar(valor: number): void {
    if (this.velocidade + valor > 200) {
      this.velocidade = 200;
    } else {
      this.velocidade += valor;
    }
    console.log(`Velocidade atual: ${this.velocidade} km/h`);
  }

  // Método para frear (nunca abaixo de 0)
  public frear(valor: number): void {
    if (this.velocidade - valor < 0) {
      this.velocidade = 0;
    } else {
      this.velocidade -= valor;
    }
    console.log(`Velocidade atual: ${this.velocidade} km/h`);
  }
}

// Exemplo de uso
const c1 = new Carro();
c1.acelerar(50);   // 70 km/h
c1.acelerar(180);  // 200 km/h (limite)
c1.frear(50);      // 150 km/h
c1.frear();     // 0 km/h (não passa disso)
