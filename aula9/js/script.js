// Atributos do Element

const titulo = document.getElementById('titulo'); console.log(titulo);

// innerText = altera ou captura o conteúdo textual do elemento titulo.innerText = "Novo Título";

// classList = retorna as classes que existem no elemento titulo.classList += "nova classe" //adiciona uma nova classe console.log(titulo.classList);

//.id = retorna o ID do elemento titulo.id = 'newID'; console.log(titulo.id);

// Read only = somente leitura (mesma coisa válido para width "clientWidth") titulo.clientHeight // retorna heigth + padding titulo.offsetHeight // retorna heigth + padding + border titulo.scrollHeight // retorna heigth total, mesmo dentro de um scroll

//getElementById() ele pega o elemento HTML pelo ID const meuTitulo document.getElementById('titulo');

//getElementsByClassName() ele pega o meu elemento pela classe

// getElementById() ele pega o elemento HTML pelo ID
const meuTitulo = document.getElementById("titulo");

// getElementsByClassName() ele pega o elemento pela classe
const paragrafo = document.getElementsByClassName("texto");

const fruta = [1, 2, 3, 4, 5];

console.log(meuTitulo);
console.log(paragrafo);

console.log(fruta);

// Array.from() converte o item selecionado em array
const novoArray = Array.from(paragrafo);

console.log(novoArray);