let  nomes = ["Emanuel","Freitas","Felipe"]; 

function buscar() {
    let nomeBusca = document.querySelector("#input").value;     
    for (let i = 0; i < nomes.length; i++){
        if (    nomeBusca == nomes[i]){
            console.log(nomeBusca + "encontrado!");
            document.querySelector("saida").textContent = nomeBusca + "encontrado!";
        }
    } 
}       

