function fazerLogin(usuario, senha) {
    try {
        if (usuario === "") {
            throw new Error("Digite seu usuário!");
        }

        if (senha.length < 6) {
            throw new Error("A senha deve ter pelo menos 6 caracteres!");
        }

        return "Login realizado com sucesso!";

    } catch (erro) {
        return erro.message;

    } finally {
        console.log("Verificação de login finalizada!");
    }
}

let usuario = prompt("Digite seu usuário:");
let senha = prompt("Digite sua senha:");

alert(fazerLogin(usuario, senha));