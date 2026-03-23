// fiz essa validação simples pra garantir que o formulário não seja enviado vazio :)

document.getElementById("formContato").addEventListener("submit", function(e) {
  e.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let mensagem = document.getElementById("mensagem").value;

  if (nome === "" || email === "" || mensagem === "") {
    alert("Preencha todos os campos!");
    return;
  }

  if (!email.includes("@")) {
    alert("E-mail inválido!");
    return;
  }

  alert("Mensagem enviada com sucesso!");
  this.reset();
});

// modo escuro
function toggleTheme() {
  document.body.classList.toggle("dark");
}