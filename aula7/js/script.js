// Variável array
let frutas = ["pêra", "uva", "maçã", "salada mista", "banana"]
console.table(frutas);

// mostra os itens das respectivas posições
console.log(frutas[4]) 

// length - conta quantos itens tem na array 
let itens = frutas.length; 
console.log("Tem " + itens, "itens na tabela frutas");

// push - adiciona um novo item ao final do array 
frutas.push("pêssego"); 
console.table(frutas);

// pop - remove o último item do array
let ultimo = frutas[frutas.length - 1];
console.log("Apagar o último: " + ultimo); 

frutas.pop(); 
console.table(frutas);

// Utilizando o laço for nessa array
for(let contadora = 0; contadora < frutas.length; contadora++){
  console.log(frutas[contadora])
}