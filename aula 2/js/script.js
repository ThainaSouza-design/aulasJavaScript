// operacoes aritmeticos
var soma = 100 + 50; //150
var subtracao = 100 - 50; // 50
var multiplicacao = 100 * 2; //200
var divisao = 500 / 2; //250
var expoente = 2 ** 4; // 16

//console.log(divisao);
//console.log(expoente);

var modulo = 14 % 5; //4

// operacoes aritmeticos {strings}

var soma = '100' + 50; //10050
var subtracao = '100' - 50; // 50 {number}
var multiplicacao = '100' * '2'; //50 {number}
var divisao = '100' / '2'; // 50 {number}
//console.log(isNaN(divisao)); // NaN = not a number
 

//a ordem importa
var total1 = 20 + 5 * 2; //30
var total2 = (20 + 5) * 2; //50
var total3 = 20 / 5 * 2; //
var total4 = 10 + 10 * 2 + 20 / 2; //

// operador aritmetico unario
// laço de repetição
var incremento = 5
incremento++
//console.log(incremento);

//for(let 'contadora = 0; contadora < 10; contadora++){
//  console.log(contadora)
//}

// Qual o resultado da seguinte expressão?
//var total = 10 + 5 * 2 / 2 + 20;

var total = 10 + 5 * 2 / 2 + 20;
console.log(total); //35

// Crie duas expressões que retornem NaN
//var soma = um / 2; //NaN
//var peso = peso + 2; // NaN 

// Somar a string '200' com o número 50 e retornar 250

var soma = +'200' + 50; //250
console.log(soma);

// Incremente o número 5 e retorne o seu valor incrementado
var incremento = 5;
incremento++;

// Como dividir o peso por 2?
var numero = '80';
var unidade = 'kg';
var peso = numero + unidade; // '80kg'
var pesoPorDois = (+numero / 2) + unidade; // NaN (Not a Number)
console.log(pesoPorDois);