 // Classe Aluno com nome e matrícula
class Aluno {
    nome: string;
    matricula: string;

    // esse constructor roda quando criamos um novo aluno
    constructor(nome: string, matricula: string) {
        // o "this" serve pra acessar os dados desse aluno
        this.nome = nome;
        this.matricula = matricula;
    }
}

// Classe Turma que guarda vários alunos
class Turma {
    alunos: Aluno[]; // lista de alunos (array)

    constructor() {
        // começa com a lista vazia
        this.alunos = [];
    }

    // esse método recebe um aluno e coloca ele na lista
    adicionarAluno(aluno: Aluno): void {
        this.alunos.push(aluno); // "push" adiciona no array
    }

    // esse método mostra todos os alunos da lista
    listarAlunos(): void {
        console.log("Alunos da turma:");
        // percorre a lista e mostra cada um
        this.alunos.forEach(a => {
            console.log(`- ${a.nome} (${a.matricula})`);
        });
    }
}

// criando alguns alunos usando "new"
const aluno1 = new Aluno("Ana", "2025001");
const aluno2 = new Aluno("Bruno", "2025002");

// criando a turma e adicionando os alunos nela
const turma1 = new Turma();
turma1.adicionarAluno(aluno1);
turma1.adicionarAluno(aluno2);

// mostrando os alunos que estão na turma
turma1.listarAlunos();
