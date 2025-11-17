console.log("Olá Mundo");
// Interpretado: roda linha por linha, sem compilação prévia.
// Tipagem fraca: tipos mudam fácil e o JS converte automaticamente quando quer.

// var  não usamos mais
// let aluna = "Karina";
const cpf = 85885555;

// aluna = "Gabriela";
// console.log(aluna);

let idade = 18;
let aluna = "Gabriela";
let diaLindo = true;
let segunda = null;
let terca;
NaN;
console.log(typeof idade);

// =   atribuição
// ==  comparação com conversão
// === comparação sem conversão
// !=  diferente com conversão
// !== diferente sem conversão
// >   maior
// <   menor
// >=  maior ou igual
// <=  menor ou igual

// let number = 2;
// let numero = "2";
// console.log(number, numero);

// console.log(numero == 2);

// console.log(number === "2");

// console.log(number != numero);

// console.log(number !== 2);

// console.log(number > 0);

// console.log(number < 5);

// console.log(number >= 0);

// console.log(number <= 8);

let numeroDoAluno = 2;
let number = 2;
// console.log(number, numero);
// console.log(numero == 2);
// console.log(2 === "2");
console.log(3 >= "2");

// DOM
// document.getElementById()
// document.getElementsByClassName()
// document.getElementsByTagName()

const titulo = document.getElementById("titulo");
//console.log(titulo); // papel do console.log, verificar para evitar e corrigir erros, neste caso vai mostrar no console do navegador que eu conseguir capturar o elemento HTML.
console.log(titulo.innerText); // Exibindo apenas o texto do título

titulo.textContent = "O prazo do desafio é até o dia 17/11"; // Alterando o texto do título

console.log(titulo.textContent); // Exibindo o texto do título alterado

// alterando estilo diretamente
titulo.style.color = "red"; // Colocando uma cor de font para o título;
titulo.style.fontSize = "50px"; // Aumantando o tamanho da fonte do título

// Parte 2 Dom
const lista = document.getElementById("lista");
//console.log(lista);

const ul = document.createElement("ul"); // Criando elementos dinamicamente
lista.appendChild(ul); //Inserindo a ul dentro da div(lista)

let li1 = document.createElement("li"); // Criando elementos dinamicamente
li1.textContent = "item 1"; // Inserindo o texto dentro da tag criada dinamicamente
ul.appendChild(li1); // Inserindo a li dentro da ul

let li2 = document.createElement("li");
li2.innerHTML = "<h2>item 2</h2>"; //Com o inner.HTML podemos colocar tags HTML
ul.appendChild(li2);
