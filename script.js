
const logradouro = document.getElementById("logradouro");
const bairro = document.getElementById("bairro");
const regiao = document.getElementById("regiao");
const estado = document.getElementById("estado");

const btn_cep = document.getElementById("btn-cep");
const input_cep = document.getElementById("input_cep");


const buscarCEP = (cep) => {

    const API_URL = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            logradouro.innerText = data.logradouro;
            bairro.innerText = data.bairro;
            regiao.innerText = data.regiao;
            estado.innerText = data.estado;
    }).catch(err => {
            logradouro.innerText = "CEP não encontrado.";
            bairro.innerText = "CEP não encontrado.";
            regiao.innerText = "CEP não encontrado.";
            estado.innerText = "CEP não encontrado.";
    })

}

btn_cep.addEventListener("click", function(event){ // para manipular um evento colocamos um parametro
    buscarCEP(input_cep.value)
    event.preventDefault() /* event.preventDefault() para NÃO recarregar a pagina */
})

