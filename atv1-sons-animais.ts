 // Classe abstrata
abstract class Animal {
  nome: string;

  constructor(nome: string) {
    this.nome = nome;
  }

  // Método abstrato
  abstract emitirSom(): void;

  // Método concreto
  apresentar(): void {
    console.log(`Olá, meu nome é ${this.nome}`);
  }
}

// Subclasse Cachorro
class Cachorro extends Animal {
  emitirSom(): void {
    console.log("Au Au");
  }
}

// Subclasse Gato
class Gato extends Animal {
  emitirSom(): void {
    console.log("Miau");
  }
}

// Teste
const cachorro = new Cachorro("Jack");
const gato = new Gato("Naninho");

cachorro.apresentar();
cachorro.emitirSom();

gato.apresentar();
gato.emitirSom();
