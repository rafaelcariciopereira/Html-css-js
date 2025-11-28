function enviarFormulario() {
    var nome = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var mensagem = document.getElementById('message').value;

    if (nome === '' || email === '' || mensagem === '') {
        document.getElementById('result').innerHTML = '<p>Todos os campos são obrigatórios.</p>';
        return;
    }

    var dadosFormulario = {
        nome: nome,
        email: email,
        mensagem: mensagem
    };

    setTimeout(function() {
        document.getElementById('result').innerHTML = '<p>Formulário enviado com sucesso!</p>';

        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
    }, 1000);
  console.log(dadosFormulario)
}
