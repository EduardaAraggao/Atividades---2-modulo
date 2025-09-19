 class Aluno {
  private nota: number;

  constructor(nota: number) {
    this.setNota(nota); // usa o setter para validar
  }

  // Getter
  public getNota(): number {
    return this.nota;
  }

  // Setter com validação (0 a 10)
  public setNota(valor: number): void {
    if (valor >= 0 && valor <= 10) {
      this.nota = valor;
    } else {
      console.log("A nota deve estar entre 0 e 10.");
    }
  }
}

// Exemplo de uso
const a1 = new Aluno(8);
console.log("Nota:", a1.getNota());

a1.setNota(12); // inválido
a1.setNota(9);  // válido
console.log("Nova Nota:", a1.getNota());