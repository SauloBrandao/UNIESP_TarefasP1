function forcaSenha() {
    const texto = document.getElementById("texto").value;
    const tamanho = texto.length;
    const resultado = document.getElementById("senha");

    if (tamanho < 6) {
        resultado.textContent = "Força da Senha: fraca";
    } else if (tamanho < 10) {
        resultado.textContent = "Força da Senha: média";
    } else {
        resultado.textContent = "Força da Senha: forte";
    }
}