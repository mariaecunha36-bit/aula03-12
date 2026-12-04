function cadastrarUsuario(nome, email, senha) {
    try {

        if (nome.trim() === "") {
            throw new Error("O nome não pode estar vazio!");
        }

        if (!email.includes("@")) {
            throw new Error("O e-mail deve conter @!");
        }

        if (senha.length < 8) {
            throw new Error("A senha deve ter pelo menos 8 caracteres!");
        }

        return "Cadastro realizado com sucesso!";

    } catch (erro) {

        return erro.message;

    } finally {

        alert("Cadastro finalizado!");

    }
}


let nome = prompt("Digite seu nome:");
let email = prompt("Digite seu e-mail:");
let senha = prompt("Digite sua senha:");

alert(cadastrarUsuario(nome || "", email || "", senha || ""));