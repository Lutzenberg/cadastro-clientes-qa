const formulario = document.getElementById("clienteForm");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const cpf = document.getElementById("cpf").value;
    const telefone = document.getElementById("telefone").value;
    const dataNascimento = document.getElementById("dataNascimento").value;

    if (nome === "") {
        alert("O nome é obrigatório.");
        return;
    }

    if (email === "") {
        alert("O email é obrigatório.");
        return;
    }
    if (!email.includes("@")) {
        alert("Email inválido.");
        return;
    }
    if (cpf === "") {
        alert("O CPF é obrigatório.");
        return;
    }
    if (telefone === "") {
        alert("O telefone é obrigatório.");
        return;
    }
    if (dataNascimento === "") {
        alert("A data de nascimento é obrigatória.");
        return;
    }

    const listaClientes = document.getElementById("listaClientes");

    const item = document.createElement("li");

    item.textContent = `${nome} - ${email} - ${cpf} - ${telefone} - ${dataNascimento} `;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.addEventListener("click", function () {
        item.remove();
    });

    item.appendChild(botaoExcluir);
    listaClientes.appendChild(item);
    alert("Cliente cadastrado com sucesso!");
});