// If - se ; Else - senão

// quando for uma opção use o if
let numero1 = 30;
if (numero1 > 20){ // condição
  console.log("O número é maior que 20"); // se for verdade 
}

// quando for duas opções use o if / else
let numero2 = 10;
if (numero2 > 20){
  console.log("O número é maior que 20")
} else{
  console.log("O número não é maior que 20") // se for mentira
} 

// quando for três opções use o if / else / else if
let numero3 = 20;
if (numero3 > 20){ 
  console.log("O número é maior que 20");
} else if (numero3 < 20){
  console.log("O número é menor que 20");
} else{
  console.log("O número é igual a 20");
}

// exemplo
let boasVindas = prompt("Em qual periodo do dia nos estamos?");

if (boasVindas == "dia"){
  console.log("bom dia");
} else if (boasVindas == "tarde"){
  console.log("boa tarde");
} else{
  console.log("boa noite");
}
