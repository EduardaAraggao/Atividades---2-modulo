// Classe Aluno com nome e matrícula
var Aluno = /** @class */ (function () {
    // esse constructor roda quando criamos um novo aluno
    function Aluno(nome, matricula) {
        // o "this" serve pra acessar os dados desse aluno
        this.nome = nome;
        this.matricula = matricula;
    }
    return Aluno;
}());
// Classe Turma que guarda vários alunos
var Turma = /** @class */ (function () {
    function Turma() {
        // começa com a lista vazia
        this.alunos = [];
    }
    // esse método recebe um aluno e coloca ele na lista
    Turma.prototype.adicionarAluno = function (aluno) {
        this.alunos.push(aluno); // "push" adiciona no array
    };
    // esse método mostra todos os alunos da lista
    Turma.prototype.listarAlunos = function () {
        console.log("Alunos da turma:");
        // percorre a lista e mostra cada um
        this.alunos.forEach(function (a) {
            console.log("- ".concat(a.nome, " (").concat(a.matricula, ")"));
        });
    };
    return Turma;
}());
// criando alguns alunos usando "new"
var aluno1 = new Aluno("Ana", "2025001");
var aluno2 = new Aluno("Bruno", "2025002");
// criando a turma e adicionando os alunos nela
var turma1 = new Turma();
turma1.adicionarAluno(aluno1);
turma1.adicionarAluno(aluno2);
// mostrando os alunos que estão na turma
turma1.listarAlunos();
