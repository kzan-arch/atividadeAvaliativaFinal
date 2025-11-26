function verificarSenha(senha) {
    if (senha.length < 6) {
        console.log("Senha fraca");
    } else {
        console.log("Senha ok");
    }
}

verificarSenha("abc123");
verificarSenha("123");  