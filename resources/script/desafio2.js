function dividir(numero1, numero2) {
    try {
        if (numero2 === 0) {
            throw new Error("Não é possível dividir por zero!");
        }

        return "Resultado: " + (numero1 / numero2);

    } catch (erro) {
        return erro.message;
    }
}

let n1 = Number(prompt("Digite o primeiro número:"));
let n2 = Number(prompt("Digite o segundo número:"));

alert(dividir(n1, n2));