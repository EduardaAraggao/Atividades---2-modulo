

class Livro {
    titulo: string;
    autor: string;

    constructor(titulo: string, autor: string) {
        this.titulo = titulo;
        this.autor = autor;
    }
}

class Biblioteca {
    livros: Livro[];

    constructor() {
        this.livros = [];
    }

    // adiciona um livro na biblioteca
    adicionarLivro(livro: Livro): void {
        this.livros.push(livro);
    }

    // procura um livro pelo título e mostra o resultado
    buscarLivroPorTitulo(titulo: string): void {
        const livroEncontrado = this.livros.find(l => l.titulo === titulo);

        if (livroEncontrado) {
            console.log(`Livro encontrado: ${livroEncontrado.titulo} - ${livroEncontrado.autor}`);
        } else {
            console.log("Livro não encontrado.");
        }
    }
}

// criando alguns livros e colocando na biblioteca
const biblioteca = new Biblioteca();
const livro1 = new Livro("Dom Casmurro", "Machado de Assis");
const livro2 = new Livro("O Hobbit", "J.R.R. Tolkien");

biblioteca.adicionarLivro(livro1);
biblioteca.adicionarLivro(livro2);

// testando a busca
biblioteca.buscarLivroPorTitulo("O Hobbit");
biblioteca.buscarLivroPorTitulo("Harry Potter");