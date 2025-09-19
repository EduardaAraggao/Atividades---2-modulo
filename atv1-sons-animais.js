var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Classe abstrata
var Animal = /** @class */ (function () {
    function Animal(nome) {
        this.nome = nome;
    }
    // Método concreto
    Animal.prototype.apresentar = function () {
        console.log("Ol\u00E1, meu nome \u00E9 ".concat(this.nome));
    };
    return Animal;
}());
// Subclasse Cachorro
var Cachorro = /** @class */ (function (_super) {
    __extends(Cachorro, _super);
    function Cachorro() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Cachorro.prototype.emitirSom = function () {
        console.log("Au Au");
    };
    return Cachorro;
}(Animal));
// Subclasse Gato
var Gato = /** @class */ (function (_super) {
    __extends(Gato, _super);
    function Gato() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Gato.prototype.emitirSom = function () {
        console.log("Miau");
    };
    return Gato;
}(Animal));
// Teste
var cachorro = new Cachorro("Rex");
var gato = new Gato("Mimi");
cachorro.apresentar();
cachorro.emitirSom();
gato.apresentar();
gato.emitirSom();
