function verificarIdade(idade) {
    try {
        if (idade < 18) {
            throw new Error("Você é menor de idade!");
        }

        return "Maior de idade";

    } catch (erro) {
        return erro.message;
    }
}

let idade = Number(prompt("Digite sua idade:"));

alert(verificarIdade(idade));