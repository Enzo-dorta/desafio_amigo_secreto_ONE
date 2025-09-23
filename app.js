let amigos = [];

function adicionarAmigo() {
    let amigo = document.getElementById("amigo").value;
    
    if (amigo) {
        amigos.push(amigo);
        listarAmigos();
        document.getElementById("amigo").value = "";
    }
    else{alert("Por favor, insira um nome.");}
}

function listarAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    let resultado = document.getElementById('resultado');

    if(amigos === 0){
        alert("A lista esta vazia!");
    }
    ordemsortida = Math.floor(Math.random() * amigos.length);
    AmigoSecreto = amigos[ordemsortida];
    
    resultado.innerHTML = "O seu amigo secreto:" + AmigoSecreto;
}
