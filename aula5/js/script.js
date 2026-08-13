let contadora = 0;

while (contadora < 10) {
  console.log("Bom dia");
  contadora++;
}

do {
  console.log(contadora);
  contadora++;
} while (contadora < 10);

let dados;
do {
  dados = prompt('1 = mostrar saldo\n2 = conta\n3 = extrato\n0 = sair');
} while (dados !== '0');