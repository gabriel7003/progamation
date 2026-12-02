const API_URL = "http://127.0.0.1:5000/cadastro"
let email
let idade
let senha
let gender

function verity() {
    erro = 0

    if(document.getElementById('email').value == '') {
        erro = erro + 1
        alert('Insira um email para acessar os filmes enaldo!')
        document.getElementById('email').style.backgroundColor = "red"
    }   else {
        email = document.getElementById('email').value
    }

    if(document.getElementById('idade'). value ==  '') {
        erro = erro + 1
        alert('Insira sua data de nascimento')
        document.getElementById('idade').style.backgroundColor = "red"
    }   else {
        idade = document.getElementById('idade').value
    }

    if(document.getElementById('senha').value == '') {
        erro = erro + 1
        alert('Bota uma senha pro mano enaldo')
        document.getElementById('senha').style.backgroundColor = "red"
    }   else {
        senha = document.getElementById('senha').value
    }

    if(erro == 0){
        informações();
        alert("Alô segurança? pode liberar o " + email)
    }
}

function sexo(choice) {
    gender = choice
    document.getElementById("mulher").style.color = "red"
    document.getElementById("homem").style.color = "red"
     document.getElementById("mulher").style.backgroundColor = "black"
      document.getElementById("homem").style.backgroundColor = "black"

    if(choice == "homem"){
        document.getElementById('homem').style.color = "green"
        document.getElementById('mulher').style.backgroundColor = "white"
    }
    if(choice == "mulher"){
        document.getElementById('mulher').style.color = "green"
        document.getElementById('homem').style.backgroundColor = "white"
    }
}

async function informações() {
    console.log("aqui")
    await fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email: email,
            idade: idade,
            senha: senha,
            gender: gender
        })
    })
}

async function entrypoint() {
    console.log("entrando")

    const resposta = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email: document.getElementById("email").value,
            senha: document.getElementById("senha").value,
            idade: document.getElementById("idade").value
            //eu e os folks não pedindo gender pra logar por pura preguiça de escrever
            //uma linha de código e no lugar colocar uma nota explicativa gigante
        })
    })

    const dados = await resposta.json()
    if (resposta.ok) {
        alert(dados.mensagem)

        window.location.href = "sitelarpado.html"
    }   else {
        alert(dados.mensagem)
    }
}