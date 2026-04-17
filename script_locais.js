//script da página locais
let locais = [];
let botao_locais = document.getElementById("botao_locais");
//funcionalidades do botao
botao_locais.addEventListener("mouseover", function(event){
    botao_locais.style.backgroundColor = "lightgreen";
})
botao_locais.addEventListener("mouseout", function(event){
    botao_locais.style.backgroundColor = "lightgray";
})
botao_locais.addEventListener("click", function(event){
    let local = {
        nome: document.getElementById("nome_lugar").value,
        coordenadas: document.getElementById("coordenadas_lugar").value,
        descricao: document.getElementById("descricao_lugar").value,
        tipo: document.getElementById("tipo_lugar").value
    }
    document.getElementById("cards").innerHTML = '';
    locais.push(local)
    for (let item of locais){
        document.getElementById("cards").innerHTML +=
        '<div class="card">' +
        '<h3>' + item.nome + '</h3>' +
        '<h3>' + item.coordenadas + '</h3>' +
        '<p>' + item.descricao + '</p>' +
        '<p>' + item.tipo + '</p>' +
        '</div>'; 
    }
})
