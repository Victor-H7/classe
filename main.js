
class Livro {
    constructor (titulo, autor, ano, genero) {
        this.titulo = titulo
        this.autor = autor
        this.ano = ano
        this.genero = genero
    }

    apresentarLivro () {
        return `Dados Livro \nTitulo:  ${this.titulo} \nAutor: ${this.autor} \nAno de Publicação: ${this.ano} \nGenero:  ${this.genero}\n`
    }
}

let livro1 = new Livro ("Lidando com pessoas difíceis", "Mike Annesley", 2021, "Desenvolvimento Pessoal")
let livro2 = new Livro ("Não deixe tudo te abalar", "Daniel Chidiac", 2026, "Auto Ajuda")
let livro3 = new Livro ("A responsabilidade de ser você mesmo", "Osho", 2001, "Espiritualidade")



console.log(livro1.titulo)

console.log(livro1.apresentarLivro())
console.log(livro2.apresentarLivro())
console.log(livro3.apresentarLivro())

livro2.genero = "Ação"
console.log(livro2.apresentarLivro ())


// --------------------------------------------------------------------------------------------------------------------------------------------------------\\

class Funcionario {
    constructor (nome, cargo, salario, horasTrabalhadas) {
         this.nome = nome
         this.cargo = cargo
         this.salario = salario
         this.horasTrabalhadas = horasTrabalhadas
    }

    mostrarDados () {
        return `Dados Funcionário \nNome: ${this.nome} \nCargo: ${this.cargo} \nSalario ${this.salario} \nhorasTrbalhadas ${this.horasTrabalhadas} \n`
    }
    
    aumentarSalario (aumento) {
        if(aumento <= 0){
            console.log ("Adicionar aumento ao salário")  // funçao para o aumento de salario
        }

        this.salario += this.salario * aumento
    }
}

let Funcionario1 = new Funcionario("Victor", "Gerente Estoque", 6000.00, 42)
let Funcionario2 = new Funcionario("José", "Estoquista", 2000, 47)


console.log(Funcionario1.mostrarDados())
console.log(Funcionario2.mostrarDados())

Funcionario1.aumentarSalario(0.10) // funçao para definir a porcentagem que vai ser aumentada (sempre usa os numeros dessa forma com zero e ponto)
Funcionario2.aumentarSalario(0.15)

console.log(Funcionario1.mostrarDados())
console.log(Funcionario2.mostrarDados())

Funcionario1.cargo = "CEO"
console.log(Funcionario1.mostrarDados ())





//------------------------------------------------------------------------------------------------------------------------------------------------------\\






class jogos {
    constructor(nome, genero, plataforma, horasJogadas, nota){
        this.nome = nome
        this.genero = genero
        this.plataforma = plataforma
        this.horasJogadas = horasJogadas
        this.nota = nota
    }

    mostrarJogo (){
        return `Informações Jogo \nNome ${this.nome} \nGenero ${this.genero} \nPlataforma ${this.plataforma} \nhorasJogadas ${this.horasJogadas} \nNota`
    }

    registrarHoras(hora){
        if(hora <=0){
            console.log("Para adicionar horas, o valor precisa ser maior que 0")
        }
        this.horasJogadas = hora
    }

    avaliarJogo (nota){
        if(nota < 0 || nota > 10){
            console.log ("Insira uma nota entre 0 e 10")
        }
        this.nota = nota 
    }
}

let jogo1 = new jogos ("GTA VI", "Ação", "Xbox S|X e Playstation 5", 100, 10)
let jogo2 = new jogos ("The Last Of Us", "Terror", "Pc", 10, 10)
let jogo3 = new jogos ("Minecraft","Criação", "Consoles e Pc", 500,10)


console.log(jogo1.mostrarJogo())
console.log(jogo2.mostrarJogo())
console.log(jogo3.mostrarJogo())

jogo1.registrarHoras(5)
jogo2.registrarHoras(12)

console.log(jogo1.mostrarJogo())
console.log(jogo2.mostrarJogo())
console.log(jogo3.mostrarJogo())

jogo1.avaliarJogo(9)
jogo2.avaliarJogo(11)

console.log(jogo1.mostrarJogo())
console.log(jogo2.mostrarJogo())
console.log(jogo3.mostrarJogo())