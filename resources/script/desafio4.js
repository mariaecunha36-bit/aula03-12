function sacar(saldo, valor) {
    try {
        if (valor <= 0) {
            throw new Error("O valor deve ser positivo!");
        }

        if (valor > saldo) {
            throw new Error("Saldo insuficiente!");
        }

        saldo = saldo - valor;

        return "Saque realizado! Saldo restante: R$ " + saldo;

    } catch (erro) {
        return erro.message;
    }
}

let saldo = Number(prompt("Digite seu saldo:"));
let valor = Number(prompt("Digite o valor do saque:"));

alert(sacar(saldo, valor));