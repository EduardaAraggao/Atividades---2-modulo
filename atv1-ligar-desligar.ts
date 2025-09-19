 // Definindo a interface IVeiculo
interface IVeiculo {
  marca: string;
  modelo: string;

  ligar(): void;
  desligar(): void;
}

// Classe Carro implementa IVeiculo
class Carro implements IVeiculo {
  marca: string;
    modelo: string;
    carro: string;

  constructor(marca: string, modelo: string) {
    this.marca = marca;
      this.modelo = modelo;
      this.carro. = carro;
  }

  ligar(): void {
    console.log(` O carro ${this.marca} ${this.modelo} está ligado!`);
  }

  desligar(): void {
    console.log(`O carro ${this.marca} ${this.modelo} foi desligado!`);
  }
}

// Classe Moto implementa IVeiculo
class Moto implements IVeiculo {
  marca: string;
  modelo: string;

  constructor(marca: string, modelo: string) {
    this.marca = marca;
    this.modelo = modelo;
  }

  ligar(): void {
    console.log(` A moto ${this.marca} ${this.modelo} está fazendo vrummm, vrummm!`);
  }

  desligar(): void {
    console.log(` A moto ${this.marca} ${this.modelo} foi desligada!`);
  }
}

//
const carro = new Carro("Toyota", "Corolla");
const moto = new Moto("Honda", "CG 160");

carro.ligar();
carro.desligar();

moto.ligar();
moto.desligar();
