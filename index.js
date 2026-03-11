// Classe base (abstração)
class Animal {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  emitirSom() {
    console.log(`${this.nome} fez um som.`);
  }
}

// Classe herdeira 1
class Cachorro extends Animal {
  constructor(nome, idade, raca) {
    super(nome, idade);
    this.raca = raca;
  }

  emitirSom() {
    console.log(`${this.nome} latiu: Au au!`);
  }
}

// Classe herdeira 2
class Gato extends Animal {
  constructor(nome, idade, cor) {
    super(nome, idade);
    this.cor = cor;
  }

  emitirSom() {
    console.log(`${this.nome} miou: Miau!`);
  }
}

// Três instâncias de objetos
const cachorro1 = new Cachorro("Rex", 3, "Labrador");
const cachorro2 = new Cachorro("Bolt", 5, "Pastor Alemão");
const gato1 = new Gato("Mimi", 2, "Branco");

// Testando os objetos
console.log(cachorro1);
cachorro1.emitirSom();

console.log(cachorro2);
cachorro2.emitirSom();

console.log(gato1);
gato1.emitirSom();