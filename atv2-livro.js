// Classe Livro
var Livro = /** @class */ (function () {
    function Livro(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
    }
    return Livro;
}());
// Classe Biblioteca
var Biblioteca = /** @class */ (function () {
    function Biblioteca() {
        this.livros = [];
    }
    Biblioteca.prototype.adicionarLivro = function (livro) {
        this.livros.push(livro);
    };
    Biblioteca.prototype.buscarLivroPorTitulo = function (titulo) {
        var achado = this.livros.find(function (l) { return l.titulo === titulo; });
        if (achado) {
            console.log("Livro encontrado: ".concat(achado.titulo, " - ").concat(achado.autor));
        }
        else {
            console.log("Livro não encontrado.");
        }
    };
    return Biblioteca;
}());
// Criando livros e testando
var livro1 = new Livro("O Hobbit", "J.R.R. Tolkien");
var livro2 = new Livro("Dom Casmurro", "Machado de Assis");
var biblioteca = new Biblioteca();
biblioteca.adicionarLivro(livro1);
biblioteca.adicionarLivro(livro2);
biblioteca.buscarLivroPorTitulo("O Hobbit");
biblioteca.buscarLivroPorTitulo("Harry Potter");
