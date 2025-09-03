function contagemFor(){
let numero, contador, mensagem = "CONTAGERM COM FOR\N";

numero = parseInt(prompt("Contagem até 500, digite um num menor que 500 e eu direi o que é par ou impar:"));

for (contador = numero; contador <= 500; contador = contador + 1) {
    if (contador % 2 === 0) {
        mensagem = mensagem + contador + " - PAR\n";
    } else {
        mensagem = mensagem + contador + " - IMPAR";
    }


    alert(mensagem);
}
}
function contagemWhile() {
    let numero, contador, mensagem = "";
    numero = parseInt(prompt("Contagem até 500, digite um num menor que 500 e eu direi o que é par ou impar:"));

    contador = numero
    
    while (contador <= 500) {
        if (contador % 2 === 0) {
            mensagem = mensagem + contador + " - PAR";
        } else {
            mensagem = mensagem + contador + " - IMPAR";
        }
        contador=contador+1;
    }
    alert(mensagem)
}


function contagemDo() {
      let numero, contador, mensagem = "CONTAGEM COM DO\n";
    numero = parseInt(prompt("Contagem até 500, digite um num menor que 500 e eu direi o que é par ou impar:"));

    contador = numero;

    do {
        if (contador % 2 === 0) {
            mensagem = mensagem + contador + " - PAR";
        } else {
            mensagem = mensagem + contador + " - IMPAR";
        }
        contador=contador+1;
    } while (condition<=500); 
}
function mostrarTabuadaDoDois() {
    let mensagem = "TABUADA DO 2\n\n";

    for (let i = 1; i <= 10; i++) {
        let resultado = 2 * i;
        mensagem += `2 x ${i} = ${resultado}\n`;
    }

    alert(mensagem);
}
function contagemPersonalizada() {
    let inicio, fim, mensagem = "";

    // Garantir que o segundo número seja maior que o primeiro
    do {
        inicio = parseInt(prompt("Digite o número de início da contagem:"));
        fim = parseInt(prompt("Digite o número final da contagem:"));

        if (fim <= inicio) {
            alert("O número final deve ser maior que o número inicial. Por favor, digite novamente.");
        }
    } while (fim <= inicio);

    // Contagem
    mensagem += `${inicio} - INÍCIO\n`;
    
    let contador = inicio + 1;
    while (contador < fim) {
        mensagem += `${contador}\n`;
        contador++;
    }

    mensagem += `${fim} - FIM`;

    alert(mensagem);
}
// Gabriel (contador)
// 497
// Araujo (numero)
// 469
// eloa (mensagem)
// "495 - IMPAR 496 - PAR 497 - IMPAR"