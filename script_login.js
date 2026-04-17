//script para a página de login
let login_feito = 0;
let nome_conta = "";
let perfis = [
    {nome: "Pedro Macedo", email: "pedrocarniello273@gmail.com"},
    {nome: "Walter White", email: "walterwhite@gmail.com"},
    {nome: "Fulano Ciclano", email: "fulano@gmail.com"}
]
let botao_login = document.getElementById("botao_login");
botao_login.addEventListener("click", function(event){
    event.preventDefault()
    alert("isso tá acontecendo pelo menos");
    if (document.getElementById("campo_nome").value == ""){
        alert("Você não prencheu o campo de nome");
    }
    if (document.getElementById("campo_email").value == ""){
        alert("Você não prencheu o campo de email");
    }
    let nome_certo = 0;
    let email_certo = 0;
    for (let i=0;i<perfis.length; i++) {
        if (document.getElementById("campo_nome").value == perfis[i].nome){
            alert("nome identificado!");
            nome_certo = 1;
        }
        else if (document.getElementById("campo_nome").value != perfis[i].nome){
            alert("nome incorreto");
            email_certo = 0;
        }
        if (document.getElementById("campo_email").value == perfis[i].email){
                alert("email identificado!")
                email_certo = 1;
            }
        else{
                alert("email incorreto");
                nome_certo = 0;
            }
        if (nome_certo == 1 && email_certo == 1){
            alert("login realizado");
            login_feito = 1;
            nome_conta = perfis[i].nome;
            break;
        }
        else{
            if (i+1 == perfis.length){
            alert("login não realizado")
            }
        }
        }
    if (login_feito == 1){
        document.getElementById("nome_perfil_logado").innerHTML = "Bom dia, " + nome_conta;
    }
    }
)