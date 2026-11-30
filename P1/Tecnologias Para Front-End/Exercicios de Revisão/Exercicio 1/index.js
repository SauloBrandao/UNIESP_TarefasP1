const cartoes = document.getElementById("cartoes");
const adicionar = document.getElementById("adicionar");

let contador = 0;

adicionar.addEventListener("click", function() {
    contador++;

    const cartao = document.createElement("div");
    cartao.classList.add("cartao");

    const texto = document.createElement("p");
    texto.textContent = "Cartão " + contador;

    const remover = document.createElement("button");
    remover.textContent = "Remover";

    remover.addEventListener("click", function() {
        cartao.remove();
    });

    cartao.appendChild(texto);
    cartao.appendChild(remover);

    cartoes.appendChild(cartao);
});