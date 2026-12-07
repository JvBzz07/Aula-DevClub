/*
    1)Lógica de programação
      Saber a sequencia que o computador/projeto
      quer que você execute as coisas

    2)Algoritmo
      Receita de bolo, passo a passo, para que o
      computador entenda o que vc quer que ele faça

    ALGORITMO
    1) Saber quem é quem (imagem, botão)
    2) Saber que o botão foi clicado
    3) Trocar a foto e o nome do personagem

    ALGORITMO 2

    3)Variaveis
    4)Funções
    É um pedacinho de código que só executa quando é chamado

    HTML = document.
    querySelector = selecionar algo no HTML.
    () = Entre parenteses você seleciona o que vc quer selecionar
    Quem ? Classe = ".nomeDaClasse"
    console.log = Mostrar no console do navegador
    innerHTML = colocar algo que está dentro d

    1) Criar um váriavel para guardar o que eu quero
    2) Ir no HTML com (o document)
    3) Selecionar quem eu quero com o querySelector
    4) Colocar entre parenteses quem eu quero selecionar (classe)
*/

let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

console.log(nome)
console.log(personagem)

function escolherPersonagem(){
  nome.innerHTML = "Jason"
  personagem.src = "imagesGTA/jason.png"
}
