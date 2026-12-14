const formulario = document.getElementById("formContacto");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;

    document.getElementById("resultado").textContent =
        "Obrigado, " + nome + "! A sua mensagem foi recebida.";

    formulario.reset();
});