let amigos = [];

function listarAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ""
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function adicionarAmigo() {
    let amigo = document.getElementById('amigo').value;
    if (amigo) {
        amigos.push(amigo);
        amigo.value = '';
        lista.innerHTML = "";
        listarAmigos();
    }
    alert("Por favor, insira um nome.");

}

function sortearAmigo() {
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = ""
    if(amigos === 0){
        let li = document.createElement("li");
        li.textContent = "A lista de amigos esta vazia!";
    }

    amigoSortido = Math.floor(Math.random() * amigos.lenght);
    AmigoSecreto = amigos[amigoSortido];

    let li = document.createElement("li");
    li.textContent = `O seu amigo secreto: ${AmigoSecreto.value}`;
}
