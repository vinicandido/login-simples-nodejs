async function cadastrar() {


    let dados = {

        nome: nome.value,
        email: email.value,
        senha: senha.value

    };


    let resposta = await fetch("/cadastro", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(dados)

    });


    let resultado = await resposta.json();

    alert(resultado.mensagem);

}




async function login() {


    let dados = {

        email: loginEmail.value,
        senha: loginSenha.value

    };


    let resposta = await fetch("/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(dados)

    });


    let resultado = await resposta.json();


    alert(resultado.mensagem);

}
